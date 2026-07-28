import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { Loader } from './components/ui/index.jsx';

const MainPage = lazy(() => import('./pages/MainPage'));
const SinglePhaseMotors = lazy(() => import('./pages/SinglePhaseMotors'));
const IndustrialMotors = lazy(() => import('./pages/IndustrialMotors'));
const BlogDetail = lazy(() => import('./pages/Blog/BlogDetail'));
const EnquiryForm = lazy(() => import('./pages/EnquiryForm'));
const Admin = lazy(() => import('./pages/Admin'));

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/about" element={<Navigate to="/#about" replace />} />
              <Route path="/products" element={<Navigate to="/#products" replace />} />
              <Route path="/single-phase-motors" element={<SinglePhaseMotors />} />
              <Route path="/industrial-motors" element={<IndustrialMotors />} />
              <Route path="/services" element={<Navigate to="/#services" replace />} />
              <Route path="/blog" element={<Navigate to="/#blog" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/enquiry" element={<EnquiryForm />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  );
}
