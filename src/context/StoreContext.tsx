import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { getGarmentById } from '../data/catalog';
import { getPathForRoute, resolveBrowserUrl } from '../data/routes';
import {
  AppRoute,
  BagItem,
  ClothingSize,
  Garment,
  OrderItemSnapshot,
  OrderRecord,
  PaymentMethod,
  WishlistItem,
} from '../types';

const GUEST_BAG_KEY = 'clishq_fashion_bag_v1';
const GUEST_WISHLIST_KEY = 'clishq_fashion_wishlist_v1';
const GUEST_ORDERS_KEY = 'clishq_fashion_orders_v1';
const NEWSLETTER_KEY = 'clishq_newsletter_subscribed_v1';

const VALID_SIZES: ClothingSize[] = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'ONE SIZE'];

function normalizeSize(raw: unknown): ClothingSize {
  if (typeof raw === 'string' && VALID_SIZES.includes(raw as ClothingSize)) {
    return raw as ClothingSize;
  }
  return 'S';
}

function sanitizeDocId(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 110);
}

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface CheckoutPayload {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
}

interface NavigateOptions {
  replace?: boolean;
  skipScroll?: boolean;
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute, options?: NavigateOptions) => void;
  syncUrlPath: (next: AppRoute) => void;
  user: User | null;
  authReady: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  bag: BagItem[];
  wishlist: WishlistItem[];
  orders: OrderRecord[];
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  bagPulseKey: number;
  lastAddedLabel: string | null;
  addToBag: (
    garment: Garment,
    size: ClothingSize,
    colorName: string,
    colorHex: string,
    quantity?: number,
  ) => Promise<void>;
  updateBagQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromBag: (itemId: string) => Promise<void>;
  toggleWishlist: (garment: Garment, colorName?: string, size?: ClothingSize) => Promise<void>;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToBag: (productId: string) => Promise<void>;
  placeOrder: (payload: CheckoutPayload) => Promise<OrderRecord>;
  subscribedEmail: string | null;
  subscribeNewsletter: (email: string, source: 'homepage' | 'footer' | 'about') => Promise<void>;
  bagCount: number;
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => resolveBrowserUrl().route);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bag, setBag] = useState<BagItem[]>(() => readJsonStorage(GUEST_BAG_KEY, []));
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() =>
    readJsonStorage(GUEST_WISHLIST_KEY, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readJsonStorage(GUEST_ORDERS_KEY, []));
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  const navigate = (next: AppRoute, options?: NavigateOptions) => {
    const targetPath = getPathForRoute(next);
    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentFull !== targetPath) {
        if (options?.replace) {
          window.history.replaceState(null, '', targetPath);
        } else {
          window.history.pushState(null, '', targetPath);
        }
      }
    }
    setRoute(next);
    if (!options?.skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const syncUrlPath = (next: AppRoute) => {
    if (typeof window === 'undefined') return;
    const targetPath = getPathForRoute(next);
    const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentFull !== targetPath) {
      window.history.replaceState(null, '', targetPath);
    }
  };

  useEffect(() => {
    const initial = resolveBrowserUrl();
    if (initial.needsRedirect) {
      window.history.replaceState(null, '', initial.canonicalPath);
    }

    const handlePopState = () => {
      const resolved = resolveBrowserUrl();
      if (resolved.needsRedirect) {
        window.history.replaceState(null, '', resolved.canonicalPath);
      }
      setRoute(resolved.route);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(GUEST_BAG_KEY, JSON.stringify(bag));
    }
  }, [bag, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(GUEST_ORDERS_KEY, JSON.stringify(orders));
    }
  }, [orders, user]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser && nextUser.emailVerified) {
        try {
          const userRef = doc(db, 'users', nextUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: nextUser.uid,
              displayName: (nextUser.displayName || 'Atelier Muse').slice(0, 120),
              email: (nextUser.email || 'muse@clishq.example').slice(0, 160),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(userRef, {
              displayName: (nextUser.displayName || 'Atelier Muse').slice(0, 120),
              email: (nextUser.email || 'muse@clishq.example').slice(0, 160),
              updatedAt: serverTimestamp(),
            });
          }

          const guestBag = readJsonStorage<BagItem[]>(GUEST_BAG_KEY, []);
          const guestWish = readJsonStorage<WishlistItem[]>(GUEST_WISHLIST_KEY, []);
          if (guestBag.length > 0 || guestWish.length > 0) {
            const batch = writeBatch(db);
            for (const item of guestBag.slice(0, 20)) {
              const safeId = sanitizeDocId(item.id);
              const itemRef = doc(db, 'users', nextUser.uid, 'bag', safeId);
              batch.set(itemRef, {
                userId: nextUser.uid,
                productId: item.productId,
                size: normalizeSize(item.size),
                colorName: item.colorName.slice(0, 80),
                colorHex: /^#[0-9a-fA-F]{6}$/.test(item.colorHex) ? item.colorHex : '#49332E',
                quantity: Math.min(20, Math.max(1, Math.round(item.quantity))),
                addedAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            }
            for (const w of guestWish.slice(0, 20)) {
              const safeProdId = sanitizeDocId(w.productId);
              const wishRef = doc(db, 'users', nextUser.uid, 'wishlist', safeProdId);
              batch.set(wishRef, {
                userId: nextUser.uid,
                productId: safeProdId,
                colorName: w.colorName.slice(0, 80),
                size: normalizeSize(w.size),
                addedAt: serverTimestamp(),
              });
            }
            await batch.commit();
            localStorage.removeItem(GUEST_BAG_KEY);
            localStorage.removeItem(GUEST_WISHLIST_KEY);
          }
        } catch (err) {
          console.error('Profile sync error:', err);
        }
      }
    });
    return unsub;
  }, []);

  const uid = user?.emailVerified ? user.uid : undefined;

  useEffect(() => {
    if (!authReady || !uid) {
      if (authReady && !uid) {
        setBag(readJsonStorage(GUEST_BAG_KEY, []));
        setWishlist(readJsonStorage(GUEST_WISHLIST_KEY, []));
        setOrders(readJsonStorage(GUEST_ORDERS_KEY, []));
      }
      return;
    }

    const bagPath = `users/${uid}/bag`;
    const bagQuery = query(collection(db, bagPath), where('userId', '==', uid), limit(50));
    const unsubBag = onSnapshot(
      bagQuery,
      (snap) => {
        const next: BagItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            productId: String(data.productId),
            size: normalizeSize(data.size),
            colorName: String(data.colorName || 'Chocolate Brown'),
            colorHex: String(data.colorHex || '#49332E'),
            quantity: Number(data.quantity) || 1,
          };
        });
        setBag(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, bagPath),
    );

    const wishPath = `users/${uid}/wishlist`;
    const wishQuery = query(collection(db, wishPath), where('userId', '==', uid), limit(50));
    const unsubWish = onSnapshot(
      wishQuery,
      (snap) => {
        const next: WishlistItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            productId: String(data.productId),
            colorName: String(data.colorName || 'Chocolate Brown'),
            size: normalizeSize(data.size),
          };
        });
        setWishlist(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, wishPath),
    );

    const ordersPath = `users/${uid}/orders`;
    const ordersQuery = query(collection(db, ordersPath), where('userId', '==', uid), limit(50));
    const unsubOrders = onSnapshot(
      ordersQuery,
      (snap) => {
        const next: OrderRecord[] = snap.docs
          .map((d) => {
            const data = d.data();
            const ts = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
            return {
              id: d.id,
              orderNumber: String(data.orderNumber),
              fullName: String(data.fullName),
              email: String(data.email),
              phone: String(data.phone),
              address: String(data.address),
              city: String(data.city),
              postalCode: String(data.postalCode),
              paymentMethod: data.paymentMethod as PaymentMethod,
              items: (data.items || []) as OrderItemSnapshot[],
              subtotal: Number(data.subtotal),
              shipping: Number(data.shipping),
              total: Number(data.total),
              status: 'confirmed' as const,
              createdAtIso: ts,
              persistedToCloud: true,
            };
          })
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
        setOrders(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, ordersPath),
    );

    return () => {
      unsubBag();
      unsubWish();
      unsubOrders();
    };
  }, [authReady, uid]);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in right now.';
      setAuthError(msg);
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
  };

  const addToBag = async (
    garment: Garment,
    size: ClothingSize,
    colorName: string,
    colorHex: string,
    quantity = 1,
  ) => {
    const safeSize = normalizeSize(size);
    const safeId = sanitizeDocId(`${garment.id}__${safeSize}__${colorName}`);
    const safeHex = /^#[0-9a-fA-F]{6}$/.test(colorHex) ? colorHex : '#49332E';

    setBagPulseKey((k) => k + 1);
    setLastAddedLabel(`${garment.name} · ${safeSize} · ${colorName}`);
    window.setTimeout(() => setLastAddedLabel(null), 2600);

    if (uid) {
      const itemPath = `users/${uid}/bag`;
      const existingItem = bag.find((b) => b.id === safeId);
      const nextQty = Math.min(20, (existingItem?.quantity || 0) + quantity);
      try {
        if (existingItem) {
          await updateDoc(doc(db, itemPath, safeId), {
            quantity: nextQty,
            size: safeSize,
            colorName: colorName.slice(0, 80),
            colorHex: safeHex,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, itemPath, safeId), {
            userId: uid,
            productId: garment.id,
            size: safeSize,
            colorName: colorName.slice(0, 80),
            colorHex: safeHex,
            quantity: Math.min(20, Math.max(1, quantity)),
            addedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `${itemPath}/${safeId}`);
      }
      return;
    }

    setBag((prev) => {
      const idx = prev.findIndex((i) => i.id === safeId);
      if (idx >= 0) {
        const clone = [...prev];
        clone[idx] = {
          ...clone[idx],
          quantity: Math.min(20, clone[idx].quantity + quantity),
        };
        return clone;
      }
      return [
        ...prev,
        {
          id: safeId,
          productId: garment.id,
          size: safeSize,
          colorName,
          colorHex: safeHex,
          quantity: Math.min(20, Math.max(1, quantity)),
        },
      ];
    });
  };

  const updateBagQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromBag(itemId);
      return;
    }
    const clamped = Math.min(20, Math.max(1, quantity));
    if (uid) {
      const path = `users/${uid}/bag/${itemId}`;
      try {
        await updateDoc(doc(db, 'users', uid, 'bag', itemId), {
          quantity: clamped,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
      return;
    }
    setBag((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity: clamped } : i)));
  };

  const removeFromBag = async (itemId: string) => {
    if (uid) {
      const path = `users/${uid}/bag/${itemId}`;
      try {
        await deleteDoc(doc(db, 'users', uid, 'bag', itemId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
      return;
    }
    setBag((prev) => prev.filter((i) => i.id !== itemId));
  };

  const isWishlisted = (productId: string) =>
    wishlist.some((w) => w.productId === productId);

  const toggleWishlist = async (
    garment: Garment,
    colorName?: string,
    size?: ClothingSize,
  ) => {
    const activeColor = colorName || garment.colors[0]?.name || 'Chocolate Brown';
    const activeSize = normalizeSize(size || garment.sizes[0] || 'S');
    const exists = wishlist.some((w) => w.productId === garment.id);

    if (uid) {
      const wishPath = `users/${uid}/wishlist/${garment.id}`;
      try {
        if (exists) {
          await deleteDoc(doc(db, 'users', uid, 'wishlist', garment.id));
        } else {
          await setDoc(doc(db, 'users', uid, 'wishlist', garment.id), {
            userId: uid,
            productId: garment.id,
            colorName: activeColor.slice(0, 80),
            size: activeSize,
            addedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, wishPath);
      }
      return;
    }

    setWishlist((prev) =>
      exists
        ? prev.filter((w) => w.productId !== garment.id)
        : [...prev, { productId: garment.id, colorName: activeColor, size: activeSize }],
    );
  };

  const moveWishlistToBag = async (productId: string) => {
    const garment = getGarmentById(productId);
    if (!garment) return;
    const saved = wishlist.find((w) => w.productId === productId);
    const color =
      garment.colors.find((c) => c.name === saved?.colorName) || garment.colors[0];
    const size = saved?.size && garment.sizes.includes(saved.size)
      ? saved.size
      : garment.sizes[0];
    await addToBag(garment, size, color.name, color.hex, 1);
    await toggleWishlist(garment, color.name, size);
    setWishlistOpen(false);
    setBagOpen(true);
  };

  const subscribeNewsletter = async (
    email: string,
    source: 'homepage' | 'footer' | 'about',
  ) => {
    const trimmed = email.trim().toLowerCase().slice(0, 160);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      throw new Error('Please enter a valid email address.');
    }
    const docId = sanitizeDocId(`sub_${trimmed}_${Date.now()}`);
    try {
      await setDoc(doc(db, 'newsletter_subscribers', docId), {
        email: trimmed,
        source,
        subscribedAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn('Newsletter cloud sync fallback:', err);
    }
    localStorage.setItem(NEWSLETTER_KEY, trimmed);
    setSubscribedEmail(trimmed);
  };

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag],
  );

  const subtotal = useMemo(() => {
    return bag.reduce((sum, item) => {
      const prod = getGarmentById(item.productId);
      return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);
  }, [bag]);

  const shippingFee = subtotal === 0 || subtotal >= 1499 ? 0 : 99;
  const totalAmount = subtotal + shippingFee;

  const placeOrder = async (payload: CheckoutPayload): Promise<OrderRecord> => {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase().replace(/[^A-Z0-9]/g, '7');
    const orderNumber = `CLQ-${code.padEnd(8, '4').slice(0, 8)}`;

    const snapshots: OrderItemSnapshot[] = bag
      .map((item) => {
        const prod = getGarmentById(item.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          size: item.size,
          colorName: item.colorName,
          colorHex: item.colorHex,
          quantity: item.quantity,
          unitPrice: prod.price,
        };
      })
      .filter((x): x is OrderItemSnapshot => x !== null);

    const computedSub = snapshots.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const computedShip = computedSub >= 1499 ? 0 : 99;
    const computedTotal = computedSub + computedShip;

    const orderObj: OrderRecord = {
      id: orderNumber,
      orderNumber,
      fullName: payload.fullName.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 160),
      phone: payload.phone.trim().slice(0, 32),
      address: payload.address.trim().slice(0, 240),
      city: payload.city.trim().slice(0, 80),
      postalCode: payload.postalCode.trim().slice(0, 24),
      paymentMethod: payload.paymentMethod,
      items: snapshots,
      subtotal: computedSub,
      shipping: computedShip,
      total: computedTotal,
      status: 'confirmed',
      createdAtIso: new Date().toISOString(),
      persistedToCloud: Boolean(uid),
    };

    if (uid) {
      const orderPath = `users/${uid}/orders/${orderNumber}`;
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, orderPath), {
          orderNumber,
          userId: uid,
          fullName: orderObj.fullName,
          email: orderObj.email,
          phone: orderObj.phone,
          address: orderObj.address,
          city: orderObj.city,
          postalCode: orderObj.postalCode,
          paymentMethod: orderObj.paymentMethod,
          items: snapshots,
          subtotal: computedSub,
          shipping: computedShip,
          total: computedTotal,
          status: 'confirmed',
          createdAt: serverTimestamp(),
        });
        for (const item of bag) {
          batch.delete(doc(db, 'users', uid, 'bag', item.id));
        }
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, orderPath);
      }
    } else {
      setOrders((prev) => [orderObj, ...prev]);
      setBag([]);
      localStorage.removeItem(GUEST_BAG_KEY);
    }

    return orderObj;
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        syncUrlPath,
        user,
        authReady,
        authError,
        signInWithGoogle,
        signOutUser,
        bag,
        wishlist,
        orders,
        bagOpen,
        setBagOpen,
        wishlistOpen,
        setWishlistOpen,
        bagPulseKey,
        lastAddedLabel,
        addToBag,
        updateBagQuantity,
        removeFromBag,
        toggleWishlist,
        isWishlisted,
        moveWishlistToBag,
        placeOrder,
        subscribedEmail,
        subscribeNewsletter,
        bagCount,
        subtotal,
        shippingFee,
        totalAmount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
