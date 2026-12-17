/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  applySeoMetadata,
  getSeoDescriptionForRoute,
  getSeoTitleForRoute,
  isIndexableRoute,
} from './data/seoTitles';
import { getPathForRoute } from './data/routes';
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
import { JournalPage } from './pages/JournalPage';
import { LookbookPage } from './pages/LookbookPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const AppRouter: React.FC = () => {
  const { route } = useStore();

  useEffect(() => {
    const indexable = isIndexableRoute(route);
    applySeoMetadata(getSeoTitleForRoute(route), getSeoDescriptionForRoute(route), {
      canonicalPath: indexable ? getPathForRoute(route) : undefined,
      indexable,
    });
  }, [route]);

  const renderPage = () => {
    switch (route.view) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return (
          <ShopPage
            key={`${route.category || 'all'}-${route.collection || 'all'}-${route.labelFilter || 'all'}`}
            initialCategory={route.category}
            initialCollection={route.collection}
            initialLabelFilter={route.labelFilter}
          />
        );
      case 'product':
        return <ProductDetailPage key={route.productId} productId={route.productId} />;
      case 'collections':
        return <CollectionsPage key={route.focus || 'all'} initialFocus={route.focus} />;
      case 'lookbook':
        return <LookbookPage />;
      case 'journal':
        return <JournalPage key={route.articleId || 'default'} initialArticleId={route.articleId} />;
      case 'about':
        return <AboutPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'confirmation':
        return <ConfirmationPage order={route.order} />;
      case 'not-found':
        return <NotFoundPage requestedPath={route.requestedPath} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#49332E] text-[#FAF6F2]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#E6B8C7] focus:text-[#49332E] focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={
              route.view === 'product'
                ? `product-${route.productId}`
                : route.view === 'shop'
                  ? `shop-${route.category || 'all'}-${route.collection || 'all'}-${route.labelFilter || 'all'}`
                  : route.view === 'journal'
                    ? `journal-${route.articleId || 'default'}`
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
