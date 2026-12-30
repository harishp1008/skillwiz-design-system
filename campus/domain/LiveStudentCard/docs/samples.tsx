import type { LiveStudentCardProps, LiveStudentFeeds } from '../LiveStudentCard';
import webcam from './media/webcam.jpg?url';
import thirdEye from './media/third-eye.jpg?url';
import screen from './media/screen.jpg?url';
import s from './LiveStudentCardGuidelines.module.css';

/* Sample students, as drawn in the PDF. */

const shot = (src: string) => <img src={src} alt="" />;
const person = (
  <svg className={s.person} viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle cx="80" cy="50" r="13" />
    <path d="M56 90c0-15 10-23 24-23s24 8 24 23z" />
  </svg>
);
export const photos: LiveStudentFeeds = { webcam: shot(webcam), thirdEye: shot(thirdEye), screen: shot(screen) };
export const blank: LiveStudentFeeds = { webcam: person, thirdEye: person, screen: person };

type Sample = Pick<LiveStudentCardProps, 'name' | 'studentId' | 'risk' | 'alert' | 'feeds'>;

export const achintya: Sample = { name: 'Achintya Mishra', studentId: 'ACHINTYA2026', risk: 96, alert: { reason: 'Looking away', count: 9, camera: 'webcam' }, feeds: photos };
export const rohit = (risk: number): Sample => ({ name: 'Rohit Das', studentId: '3009929', risk, alert: { reason: 'Second person', camera: 'webcam' }, feeds: blank });
export const inderjeet: Sample = { name: 'Inderjeet Kaur', studentId: '777790', risk: 48, alert: { reason: 'Looking away', count: 4, camera: 'webcam' }, feeds: blank };
export const nisha: Sample = { name: 'Nisha Verma', studentId: '71108', risk: 12, feeds: blank };
export const krishna: Sample = { name: 'Krishna Kumar', studentId: '12215', risk: 82, alert: { reason: 'ID mismatch', camera: 'webcam' }, feeds: blank };
export const kabir: Sample = { name: 'Kabir Sen', studentId: '60314', risk: 12, feeds: blank };
export const neha = (risk: number): Sample => ({ name: 'Neha Rao', studentId: '20099', risk, alert: { reason: 'Tab switch', count: 5, camera: 'screen' }, feeds: blank });
export const pratik: Sample = { name: 'Pratik Mahto', studentId: '41870', risk: 44, alert: { reason: 'Side cam weak signal', camera: 'thirdEye' }, feeds: blank };
export const harveer: Sample = { name: 'Harveer Singh', studentId: '30002', risk: 71, alert: { reason: 'Phone detected', camera: 'thirdEye' }, feeds: blank };
