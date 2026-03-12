/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import ShopTheRoom from './components/ShopTheRoom';
import Catalog from './components/Catalog';
import Showrooms from './components/Showrooms';
import VipAdvisory from './components/VipAdvisory';
import Facilities from './components/Facilities';
import Footer from './components/Footer';
import WhatsAppCTA from './components/WhatsAppCTA';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-snow font-sans text-dark selection:bg-gold selection:text-white">
      <Preloader onComplete={() => setIsLoaded(true)} />
      
      {isLoaded && (
        <>
          <Header />
          <Hero />
          <ShopTheRoom />
          <Catalog />
          <Showrooms />
          <VipAdvisory />
          <Facilities />
          <Footer />
          <WhatsAppCTA />
        </>
      )}
    </div>
  );
}
