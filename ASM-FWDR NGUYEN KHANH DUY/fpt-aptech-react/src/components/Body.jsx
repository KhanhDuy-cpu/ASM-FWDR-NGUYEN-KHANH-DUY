import React from 'react';
import ObjectSection from './Object';
import SubjectSection from './Subject';

function HeroBanner() {
  return (
    <section className="hero-banner" aria-label="FPT Aptech Featured Banner">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="fpt-badge">
            <span className="badge-top">FPT</span>
            <span className="badge-sub">
              EDUCATION
              <br />
              APTECH&apos;S MASTER
              <br />
              FRANCHISE
            </span>
            <span className="badge-country">IN VIETNAM</span>
            <span className="badge-since">SINCE</span>
            <span className="badge-year">1999</span>
          </div>

          <div className="hero-slogan">
            <p>HỌC LẬP TRÌNH</p>
            <p>HỌC APTECH</p>
            <p>HỌC TẠI FPT</p>
          </div>
        </div>

        <div className="hero-collage" aria-hidden="true">
          <div className="hex-grid">
            <div className="hex hex-1"><span>Class</span></div>
            <div className="hex hex-2"><span>Lab</span></div>
            <div className="hex hex-3"><span>Team</span></div>
            <div className="hex hex-4"><span>Award</span></div>
            <div className="hex hex-5"><span>Grad</span></div>
            <div className="hex hex-6"><span>Code</span></div>
            <div className="hex hex-7"><span>Demo</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Body() {
  return (
    <main className="site-body">
      <HeroBanner />
      <ObjectSection />
      <SubjectSection />
    </main>
  );
}

export default Body;
