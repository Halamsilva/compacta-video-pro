/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const VideoCompressor = lazy(() => import('./components/VideoCompressor'));

export default function App() {
  return (
    <div className="min-h-screen bg-black selection:bg-blue-500/30 selection:text-blue-200 antialiased font-sans">
      <Header />
      <main>
        <Hero />
        <Suspense fallback={
          <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-zinc-400">Carregando ferramenta de compressão...</p>
          </div>
        }>
          <VideoCompressor />
        </Suspense>
        <Benefits />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
