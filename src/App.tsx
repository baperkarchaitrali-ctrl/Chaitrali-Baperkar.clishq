/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { HomePage } from './pages/HomePage';
import { LookbookPage } from './pages/LookbookPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const AppRouter: React.FC = () => {
  const { route } = useStore();

  const renderPage = () => {
    switch (route.view) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return (
          <ShopPage
            key={`${route.category || 'all'}-${route.collection || 'all'}`}
            initialCategory={route.category}
            initialCollection={route.collection}
          />
        );
      case 'product':
        return <ProductDetailPage key={route.productId} productId={route.productId} />;
      case 'collections':
        return <CollectionsPage key={route.focus || 'all'} initialFocus={route.focus} />;
      case 'lookbook':
        return <LookbookPage />;
      case 'about':
        return <AboutPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'confirmation':
        return <ConfirmationPage order={route.order} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#49332E] text-[#FAF6F2]">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={
              route.view === 'product'
                ? `product-${route.productId}`
                : route.view === 'shop'
                  ? `shop-${route.category || 'all'}-${route.collection || 'all'}`
                  : route.view
            }
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <ShoppingBagDrawer />
      <WishlistDrawer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <AppRouter />
      </StoreProvider>
    </ErrorBoundary>
  );
}
