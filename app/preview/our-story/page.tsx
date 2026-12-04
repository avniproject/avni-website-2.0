// Our story is now live at /about/; this preview address is kept for links already shared
import type { Metadata } from 'next';
export { default } from '../../about/page';

export const metadata: Metadata = { title: 'Our story | Avni', robots: { index: false, follow: false }, alternates: { canonical: '/about/' } };
