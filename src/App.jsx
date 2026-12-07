import React, { Suspense, lazy } from 'react';
import Main from './Component/Main/Main';
import { ContextHandler } from './Component/Navbar/Context';
import Navbar from './Component/Navbar/Navbar';

const Footer = lazy(() => import('./Component/footer/Footer'));

function App() {
  return (
    <ContextHandler>
      <Navbar />
      <Main />
      <Suspense fallback={<div className="h-40 bg-zinc-950" />}>
        <Footer />
      </Suspense>
    </ContextHandler>
  );
}

export default App;
