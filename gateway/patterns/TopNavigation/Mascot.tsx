import { mascotSrc, type StreakMood } from './assets';
import s from './TopNavigation.module.css';

/** The flame mascot. Decorative (alt=""): the state is always in the text beside it. The height is the flame's, so the image is a little taller. */
export function StreakMascot({ mood, size }: { mood: StreakMood; size: 'chip' | 'header' }) {
  return <img className={s.mascot} data-size={size} src={mascotSrc[mood]} alt="" data-mood={mood} draggable={false} />;
}
