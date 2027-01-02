/** A time token read from an element, in milliseconds. A production build may rewrite “3000ms” as “3s”. */
export const cssMs = (el: HTMLElement, name: string) => {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  const number = parseFloat(value) || 0;
  return value.endsWith('ms') ? number : number * 1000;
};
