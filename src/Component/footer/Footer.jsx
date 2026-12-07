import React from 'react';
import MainFooter from './footer main/MainFooter';
import FooterDesktop from './footer nav/footer desktop/FooterDesktop';
import FooterMobile from './footer nav/footer mobile/FooterMobile';

function Footer() {
  return (
    <footer className="mt-0">
      <div className="footer-nav-container relative bg-zinc-950 pt-12 pb-12 px-4 sm:px-6 lg:px-8">
        <svg
          viewBox="0 0 1366 19.18"
          preserveAspectRatio="none"
          className="wave2 pointer-events-none"
        >
          <path
            d="M683.1,18.3C386.63,18.3,129.24,10.85,0,0V19.18H1366V0C1236.66,10.84,979.37,18.3,683.1,18.3Z"
            fill="#09090b"
          ></path>
        </svg>
        <div className="max-w-7xl mx-auto">
          <FooterMobile />
          <FooterDesktop />
        </div>
      </div>

      <MainFooter />
    </footer>
  );
}

export default Footer;
