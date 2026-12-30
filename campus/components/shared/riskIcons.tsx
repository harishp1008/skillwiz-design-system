/* The two risk marks: a level is never carried by colour alone. */
export const riskTriangle = (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M6 1.5 11.2 10.5H.8z" />
  </svg>
);
export const riskDiamond = (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M6 .8 11.2 6 6 11.2.8 6z" />
  </svg>
);

/** High from 70, medium 40 to 69, low below 40. */
export const riskLevel = (risk: number): 'high' | 'medium' | 'low' => (risk >= 70 ? 'high' : risk >= 40 ? 'medium' : 'low');
