import React from 'react';
import { invitationData } from '../../data/invitationData';
import { GaneshCrest } from '../common/GaneshCrest';
import './HeroScene.css';

export function HeroScene({ refs }) {
  const { eyebrow, brideName, groomName, hashtag } = invitationData.hero;

  return (
    <div
      ref={refs?.heroScene}
      className="hero-scene"
      aria-label="The Wedding Invitation of Anusha and Mohit"
    >
      <img
        src="/assets/hero-mandap-bg.jpg"
        alt="Lakeside floral mandap illustration with bride and groom"
        className="hero-scene__bg"
        draggable={false}
      />

      {/* Top hanging brass lanterns that gently sway */}
      <img
        ref={refs?.lanternLeft}
        src="/assets/hero-brass-lantern.png"
        alt=""
        aria-hidden="true"
        className="hero-lantern hero-lantern--left"
        draggable={false}
      />
      <img
        ref={refs?.lanternRight}
        src="/assets/hero-brass-lantern.png"
        alt=""
        aria-hidden="true"
        className="hero-lantern hero-lantern--right"
        draggable={false}
      />

      {/* Centered sky typography overlay (fades in after Hero appears) */}
      <header ref={refs?.heroTextBlock} className="hero-sky-header">
        <GaneshCrest className="hero-sky-header__crest" size={40} />
        <p className="hero-sky-header__eyebrow">{eyebrow}</p>
        <h1 className="hero-sky-header__names">
          <span className="hero-sky-header__name">{brideName}</span>
          <span className="hero-sky-header__amp">&amp;</span>
          <span className="hero-sky-header__name">{groomName}</span>
        </h1>
        <p className="hero-sky-header__hashtag">{hashtag}</p>
      </header>

      {/* Soft cream feather blend into the Golden Scroll page canvas below */}
      <div className="hero-scene__bottom-feather" aria-hidden="true" />
    </div>
  );
}
