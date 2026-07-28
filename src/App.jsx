import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { Loader } from './components/ui/index.jsx';

const MainPage = lazy(() => import('./pages/MainPage'));
const About = lazy(() => import('./pages/About'));
const SinglePhaseMotors = lazy(() => import('./pages/SinglePhaseMotors'));
const IndustrialMotors = lazy(() => import('./pages/IndustrialMotors'));
const ThreePhaseMotors = lazy(() => import('./pages/ThreePhaseMotors'));
const FlangeMountedMotors = lazy(() => import('./pages/FlangeMountedMotors'));
const BrakeMotors = lazy(() => import('./pages/BrakeMotors'));
const ElevatorMotors = lazy(() => import('./pages/ElevatorMotors'));
const MonoblockPumps = lazy(() => import('./pages/MonoblockPumps'));
const CentrifugalPumps = lazy(() => import('./pages/CentrifugalPumps'));
const SubmersiblePumps = lazy(() => import('./pages/SubmersiblePumps'));
const ChemicalPumps = lazy(() => import('./pages/ChemicalPumps'));
const HotWaterPumps = lazy(() => import('./pages/HotWaterPumps'));
const SewagePumps = lazy(() => import('./pages/SewagePumps'));
const IndustrialFans = lazy(() => import('./pages/IndustrialFans'));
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
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Navigate to="/#products" replace />} />
              <Route path="/single-phase-motors" element={<SinglePhaseMotors />} />
              <Route path="/industrial-motors" element={<IndustrialMotors />} />
              <Route path="/three-phase-motors" element={<ThreePhaseMotors />} />
              <Route path="/flange-mounted-motors" element={<FlangeMountedMotors />} />
              <Route path="/brake-motors" element={<BrakeMotors />} />
              <Route path="/elevator-motors" element={<ElevatorMotors />} />
              <Route path="/monoblock-pumps" element={<MonoblockPumps />} />
              <Route path="/centrifugal-pumps" element={<CentrifugalPumps />} />
              <Route path="/submersible-pumps" element={<SubmersiblePumps />} />
              <Route path="/chemical-pumps" element={<ChemicalPumps />} />
              <Route path="/hot-water-pumps" element={<HotWaterPumps />} />
              <Route path="/sewage-pumps" element={<SewagePumps />} />
              <Route path="/industrial-fans" element={<IndustrialFans />} />
              <Route path="/services" element={<Navigate to="/#services" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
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
