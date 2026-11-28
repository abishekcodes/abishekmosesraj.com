'use client';

import React from 'react';

// Fixed ambient glow behind every section. Its colours are theme tokens
// (--bg-ambient-*) and its styles, including the reduced-motion stop, live in
// app/globals.css under .bg-animation; it reuses the shared `float` keyframes.
const BackgroundAnimation = () => <div className="bg-animation" aria-hidden="true" />;

export default BackgroundAnimation;
