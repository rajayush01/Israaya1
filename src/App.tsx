// import { useEffect, useState } from 'react'
// import { Routes, Route, useLocation } from 'react-router-dom'
// import { AnimatePresence, m } from 'framer-motion'
// import useSmoothScroll from '@/hooks/useSmoothScroll'
// import { preloadCritical, preloadRest } from '@/lib/preload'

// import Header from '@/components/layout/Header'
// import Footer from '@/components/layout/Footer'
// import CartDrawer from '@/components/shop/CartDrawer'
// import SearchOverlay from '@/components/shop/SearchOverlay'
// import NewsletterPopup from '@/components/shop/NewsletterPopup'
// // import CustomCursor from '@/components/ui/CustomCursor'
// import Loader from '@/components/ui/Loader'

// import Home from '@/pages/Home'
// import Shop from '@/pages/Shop'
// import Product from '@/pages/Product'
// import Collections from '@/pages/Collections'
// import CollectionDetail from '@/pages/CollectionDetail'
// import Stories from '@/pages/Stories'
// import StoryDetail from '@/pages/StoryDetail'
// import About from '@/pages/About'
// import Contact from '@/pages/Contact'



// function PageTransition({ children }: { children: React.ReactNode }) {
//   // Opacity-only: fading a whole page is cheap, translating it forces a huge repaint.
//   return (
//     <m.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } }}
//       exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } }}
//     >
//       {children}
//     </m.div>
//   )
// }

// function AnimatedRoutes() {
//   const location = useLocation()

//   return (
//     <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
//       <Routes location={location} key={location.pathname}>
//         <Route path="/" element={<PageTransition><Home /></PageTransition>} />
//         <Route path="/shop" element={<PageTransition><Shop /></PageTransition>} />
//         <Route path="/product/:id" element={<PageTransition><Product /></PageTransition>} />
//         <Route path="/collections" element={<PageTransition><Collections /></PageTransition>} />
//         <Route path="/collections/:slug" element={<PageTransition><CollectionDetail /></PageTransition>} />
//         <Route path="/stories" element={<PageTransition><Stories /></PageTransition>} />
//         <Route path="/stories/:slug" element={<PageTransition><StoryDetail /></PageTransition>} />
//         <Route path="/about" element={<PageTransition><About /></PageTransition>} />
//         <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
//       </Routes>
//     </AnimatePresence>
//   )
// }

// function App() {
//   const [loading, setLoading] = useState(true)
//   const [assetsReady, setAssetsReady] = useState(false)

//   useSmoothScroll()

  // Validate a saved sign-in once on start; an expired token signs the shopper out quietly.
  // useEffect(() => {
  //   if (useAuth.getState().token) refreshProfile().catch(() => undefined)
  // }, [])

//   useEffect(() => {
//     // 1) the loader waits for the hero to be decoded, 2) then everything else warms up in the background
//     preloadCritical().then(() => {
//       setAssetsReady(true)
//       preloadRest()
//     })
//   }, [])

//   return (
//     <div className="grain">
//       {loading && <Loader ready={assetsReady} onDone={() => setLoading(false)} />}
//       {/* <CustomCursor /> */}
//       <Header />
//       <main>
//         <AnimatedRoutes />
//       </main>
//       <Footer />
//       <CartDrawer />
//       <SearchOverlay />
//       <NewsletterPopup />
//     </div>
//   )
// }

// export default App



import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'

import useSmoothScroll from '@/hooks/useSmoothScroll'
import { preloadCritical, preloadRest, whenIdle } from '@/lib/preload'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/shop/CartDrawer'
import SearchOverlay from '@/components/shop/SearchOverlay'
import NewsletterPopup from '@/components/shop/NewsletterPopup'
import Loader from '@/components/ui/Loader'
import DataLoader from '@/components/ui/DataLoader'
import ScrollToTop, { scrollToTopNow } from '@/components/layout/ScrollToTop'

import Home from '@/pages/Home'
const Shop = lazy(() => import('@/pages/Shop'))
const Product = lazy(() => import('@/pages/Product'))
const Collections = lazy(() => import('@/pages/Collections'))
const CollectionDetail = lazy(() => import('@/pages/CollectionDetail'))
const Stories = lazy(() => import('@/pages/Stories'))
const StoryDetail = lazy(() => import('@/pages/StoryDetail'))
const About = lazy(() => import('@/pages/About'))
const Contact = lazy(() => import('@/pages/Contact'))
const FAQs = lazy(() => import('@/pages/FAQ'))
const Shipping = lazy(() => import('@/pages/Shipping'))
const Returns = lazy(() => import('@/pages/Returns'))
const FAQ = FAQs
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const Login = lazy(() => import('@/pages/Login'))
const Account = lazy(() => import('@/pages/Account'))
const Checkout = lazy(() => import('@/pages/Checkout'))
const CheckoutSuccess = lazy(() => import('@/pages/CheckoutSuccess'))
import { CatalogProvider } from '@/lib/catalog'
// import { refreshProfile, useAuth } from '@/lib/auth'

function PageTransition({
  children,
  fallback = <DataLoader className="min-h-[70vh]" />,
}: {
  children: ReactNode
  fallback?: ReactNode
}) {
  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          duration: 0.4,
          ease: [0.25, 1, 0.5, 1],
        },
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.18,
          ease: 'easeIn',
        },
      }}
    >
      <Suspense fallback={fallback}>{children}</Suspense>
    </m.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={scrollToTopNow}
    >
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<PageTransition><Home /></PageTransition>}
        />
        <Route
          path="/shop"
          element={
            <PageTransition fallback={<DataLoader label="Loading pieces" className="min-h-[70vh]" />}>
              <Shop />
            </PageTransition>
          }
        />
        <Route
          path="/product/:id"
          element={<PageTransition><Product /></PageTransition>}
        />
        <Route
          path="/collections"
          element={<PageTransition><Collections /></PageTransition>}
        />
        <Route
          path="/collections/:slug"
          element={<PageTransition><CollectionDetail /></PageTransition>}
        />
        <Route
          path="/stories"
          element={<PageTransition><Stories /></PageTransition>}
        />
        <Route
          path="/faq"
          element={<PageTransition><FAQ /></PageTransition>}
        />
        <Route
          path="/stories/:slug"
          element={<PageTransition><StoryDetail /></PageTransition>}
        />
        <Route
          path="/about"
          element={<PageTransition><About /></PageTransition>}
        />
        <Route
          path="/contact"
          element={<PageTransition><Contact /></PageTransition>}
        />
        <Route
          path="/faqs"
          element={<PageTransition><FAQs /></PageTransition>}
        />
        <Route
          path="/shipping"
          element={<PageTransition><Shipping /></PageTransition>}
        />
        <Route
          path="/returns"
          element={<PageTransition><Returns /></PageTransition>}
        />
        <Route
          path="/privacy-policy"
          element={<PageTransition><Privacy /></PageTransition>}
        />
        <Route
          path="/terms"
          element={<PageTransition><Terms /></PageTransition>}
        />
        <Route
          path="/login"
          element={<PageTransition><Login /></PageTransition>}
        />
        <Route
          path="/account"
          element={<PageTransition><Account /></PageTransition>}
        />
        <Route
          path="/checkout"
          element={<PageTransition><Checkout /></PageTransition>}
        />
        <Route
          path="/checkout/success"
          element={<PageTransition><CheckoutSuccess /></PageTransition>}
        />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [assetsReady, setAssetsReady] = useState(false)

  useSmoothScroll()

  useEffect(() => {
    let cancelled = false

    preloadCritical()
      .then(() => {
        if (cancelled) return

        setAssetsReady(true)
        void preloadRest()
        whenIdle(() => {
          void import('@/pages/Shop')
          void import('@/pages/Product')
        })
      })
      .catch((error) => {
        console.error('Failed to preload critical assets:', error)

        if (!cancelled) {
          setAssetsReady(true)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <CatalogProvider>
    <div className="grain">
      {loading && (
        <Loader
          ready={assetsReady}
          onDone={() => setLoading(false)}
        />
      )}

      <ScrollToTop />
      <Header />

      <main>
        <AnimatedRoutes />
      </main>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <NewsletterPopup />
    </div>
    </CatalogProvider>
  )
}

export default App

