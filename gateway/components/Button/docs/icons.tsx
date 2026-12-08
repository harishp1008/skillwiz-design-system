import type { ReactNode } from 'react';

/* Documentation-only line icons (2px stroke, currentColor), the ones the Button spec names. */
const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const icons = {
  plus: <Svg><path d="M5 12h14" /><path d="M12 5v14" /></Svg>,
  upload: <Svg><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5" /><path d="M12 3v12" /></Svg>,
  download: <Svg><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></Svg>,
  trash: <Svg><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><path d="M10 11v6" /><path d="M14 11v6" /></Svg>,
  eye: <Svg><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></Svg>,
  chevronDown: <Svg><path d="m6 9 6 6 6-6" /></Svg>,
  arrowRight: <Svg><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></Svg>,
  arrowUpRight: <Svg><path d="M7 7h10v10" /><path d="M7 17 17 7" /></Svg>,
  maximize: <Svg><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></Svg>,
  ellipsis: <Svg><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></Svg>,
  close: <Svg><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Svg>,
  radio: <Svg><circle cx="12" cy="12" r="9" /></Svg>,
};
