# CLISHQ Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Owner Isolation**: All PII (`users/{userId}`, `orders`), shopping bags (`bag`), and Dolphin wishlists (`wishlist`) are strictly readable and writable only by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. **Parent Existence Gate**: Subcollection writes (`bag`, `wishlist`, `orders`) require the parent `/users/{userId}` document to exist (using `exists()` on create/update or `existsAfter()` during batched writes).
3. **Immutable Audit & Identity Fields**: `uid`, `userId`, `createdAt`, `addedAt`, `orderNumber`, and `items` on submitted orders cannot be mutated after creation.
4. **Terminal Order Locking**: Once an order is created with `status: 'confirmed'`, client updates and deletions are forbidden.
5. **Bounded Sizes & Strict Keys**: Every string enforces `.size()` limits, every ID validates `^[a-zA-Z0-9_\\-]+$`, every document enforces `keys().hasAll(...)` and `keys().hasOnly(...)`, and `items` on orders is strictly bounded `1 <= items.size() <= 25`.
6. **Temporal Integrity**: `createdAt`, `addedAt`, and `updatedAt` must equal `request.time`.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. **Cross-user read**: Authenticated User B attempts `get` on `/users/userA/orders/order1`.
2. **Cross-user list**: Authenticated User B attempts `list` on `/users/userA/bag`.
3. **Unverified email write**: Authenticated user with `email_verified: false` writes to `/users/{uid}/bag/item1`.
4. **Identity spoofing**: User A creates `/users/userA/bag/item1` with `userId: "userB"`.
5. **Shadow / ghost field injection**: User A creates `/users/userA` with extra field `isAdmin: true`.
6. **ID poisoning**: User A creates `/users/userA/bag/` with 500-char ID or invalid characters `../admin`.
7. **Timestamp spoofing**: User A creates order with backdated `createdAt` (`!= request.time`).
8. **Quantity overflow**: User A creates bag item with `quantity: 9999` or `-5` or `"3"`.
9. **Order tampering**: User A attempts `update` on `/users/userA/orders/order1` to alter `total` or `status`.
10. **Catalog tampering**: Authenticated user attempts `create` or `update` on `/products/prod1`.
11. **Oversized string DoS**: User A writes a 50KB `address` string to `/users/userA/orders/order1`.
12. **Unbounded array DoS**: User A submits an order with 100 items (`items.size() > 25`) or empty `items: []`.
