import type { Decorator } from '@storybook/react-vite';

/** One design system as Storybook sees it. The CSS comes from the system itself; tooling holds no design values. */
export interface SystemStyles {
  /** Sidebar section the system's stories live under, e.g. "Campus". */
  section: string;
  /** The system's whole stylesheet (tokens, font, base), imported with ?inline. */
  css: string;
}

const ATTR = 'data-design-system';

/** Make `system` the only design-system stylesheet in the preview. Prepended so component CSS still comes after it. */
function apply(system: SystemStyles | undefined) {
  const current = document.head.querySelector<HTMLStyleElement>(`style[${ATTR}]`);
  if (current && current.getAttribute(ATTR) === system?.section) return;
  current?.remove();
  if (!system) return;
  const el = document.createElement('style');
  el.setAttribute(ATTR, system.section);
  el.textContent = system.css;
  document.head.prepend(el);
}

/** Loads only the tokens and font of the system a story belongs to, chosen by the story title's first segment. */
export function withSystemStyles(systems: SystemStyles[]): Decorator {
  return (Story, context) => {
    const section = context.title.split('/')[0];
    apply(systems.find((s) => s.section === section));
    return Story();
  };
}
