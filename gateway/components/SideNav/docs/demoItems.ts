import type { SideNavItem } from '../SideNav';

/** The seven destinations of the student app, used by the page and the stories. Only this list changes between products. */
export const demoItems: SideNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: '#dashboard' },
  { id: 'courses', label: 'Courses', icon: 'book-open', href: '#courses' },
  { id: 'assessment', label: 'Assessment', icon: 'award', href: '#assessment' },
  { id: 'classroom', label: 'Classroom', icon: 'users', href: '#classroom' },
  { id: 'mentors', label: 'Mentors', icon: 'user-check', href: '#mentors' },
  { id: 'code-editor', label: 'Code editor', icon: 'terminal', href: '#code-editor' },
  { id: 'mock-interview', label: 'Mock interview', icon: 'video', href: '#mock-interview' },
];
