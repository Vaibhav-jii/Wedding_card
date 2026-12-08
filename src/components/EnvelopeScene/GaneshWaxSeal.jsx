import React from 'react';

export function GaneshWaxSeal({ innerRef }) {
  return (
    <div ref={innerRef} className="wax-seal-wrapper">
      <div className="wax-seal__under-shadow" aria-hidden="true" />
      <img
        src="/assets/ganesh-wax-seal.png"
        alt="Crimson wax seal embossed with Lord Ganesha"
        className="wax-seal__image"
        draggable={false}
      />
    </div>
  );
}
