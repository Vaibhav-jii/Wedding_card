import React, { useEffect, useRef, useState } from 'react';
import './AudioEqualizerButton.css';

/**
 * Floating white circular bottom-right audio control observed throughout
 * the reference experience after the envelope reveal.
 * Uses a gentle synthesized ambient warm chord drone via Web Audio API so
 * toggling works offline without missing audio files.
 */
export function AudioEqualizerButton({ visible = false, suppressed = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      setIsPlaying((prev) => !prev);
      return;
    }

    if (!audioCtxRef.current) {
      const ctx = new AudioContextClass();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0, ctx.currentTime);
      master.connect(ctx.destination);

      // Gentle pastel tanpura/harmonium-like fifth + octave pad (C4, G4, C5)
      const freqs = [261.63, 392.0, 523.25];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const subGain = ctx.createGain();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        subGain.gain.setValueAtTime(0.035 / (idx + 1), ctx.currentTime);
        osc.connect(subGain);
        subGain.connect(master);
        osc.start();
      });

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (!isPlaying) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.6);
      setIsPlaying(true);
    } else {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0, ctx.currentTime + 0.35);
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
      aria-pressed={isPlaying}
      className={[
        'audio-fab',
        visible ? 'audio-fab--visible' : '',
        suppressed ? 'audio-fab--suppressed' : '',
        isPlaying ? 'audio-fab--playing' : '',
      ].join(' ')}
    >
      {isPlaying ? (
        <span className="audio-fab__bars" aria-hidden="true">
          <i className="audio-fab__bar audio-fab__bar--1" />
          <i className="audio-fab__bar audio-fab__bar--2" />
          <i className="audio-fab__bar audio-fab__bar--3" />
          <i className="audio-fab__bar audio-fab__bar--4" />
        </span>
      ) : (
        <svg className="audio-fab__note" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 4v11.2a3.2 3.2 0 1 1-1.6-2.77V6.6l7-1.6v8.2a3.2 3.2 0 1 1-1.6-2.77V7.1L12 8.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
