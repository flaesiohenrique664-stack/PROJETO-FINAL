import React from 'react'

function Glyph({ children, size = 18, className = '' }) {
  return <span aria-hidden="true" className={className}
    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, lineHeight: 1, fontSize: Math.max(12, size * 0.9), flexShrink: 0 }}>
    {children}
  </span>
}

export const ArrowDown = (props) => <Glyph {...props}>↓</Glyph>
export const ArrowLeft = (props) => <Glyph {...props}>←</Glyph>
export const ArrowRight = (props) => <Glyph {...props}>→</Glyph>
export const ArrowUpRight = (props) => <Glyph {...props}>↗</Glyph>
export const Asterisk = (props) => <Glyph {...props}>✳</Glyph>
export const Clapperboard = (props) => <Glyph {...props}>▤</Glyph>
export const Menu = (props) => <Glyph {...props}>☰</Glyph>
export const MousePointer2 = (props) => <Glyph {...props}>↖</Glyph>
export const Palette = (props) => <Glyph {...props}>◉</Glyph>
export const Sparkles = (props) => <Glyph {...props}>✦</Glyph>
export const X = (props) => <Glyph {...props}>×</Glyph>
