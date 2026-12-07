import React from 'react';
import NavLeft from './NavLeft';
import NavRight from './NavRight';
import Submenu from './Submenu';

function Navbar() {
  return (
    <header className="sticky top-0 z-[100] w-full shadow-lg shadow-black/10 backdrop-blur-md">
      <nav className="w-full" aria-label="ناوبری اصلی ایرانسل">
        <div className="flex flex-wrap bg-zinc-950/95">
          <NavLeft />
          <NavRight />
        </div>
        <Submenu />
      </nav>
    </header>
  );
}

export default Navbar;
