import logo from './skillwiz-logo.png';
import alert from './mascot-alert.png';
import safe from './mascot-safe.png';
import urgent from './mascot-urgent.png';
import shielded from './mascot-shielded.png';
import paused from './mascot-paused.png';
import milestone from './mascot-milestone.png';
import ember from './mascot-ember.png';
import cold from './mascot-cold.png';

/** The SkillWiz logo, cropped from the Top navigation PDF. */
export const skillWizLogo = logo;

/** The eight emotions of the production streak mascot, cropped from the Streak popover PDF. */
export type StreakMood = 'alert' | 'safe' | 'urgent' | 'shielded' | 'paused' | 'milestone' | 'ember' | 'cold';
export const mascotSrc: Record<StreakMood, string> = { alert, safe, urgent, shielded, paused, milestone, ember, cold };
