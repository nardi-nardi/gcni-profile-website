import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import HubShell from '@/hub/HubShell';
import '../../admin.css';
import '@/hub/hub.css';

export const metadata: Metadata = {
  title: 'GCNI Hub',
  robots: { index: false, follow: false }
};

const HubLayout = ({ children }: { children: ReactNode }) => <HubShell>{children}</HubShell>;

export default HubLayout;
