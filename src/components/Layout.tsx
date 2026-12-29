import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="group/situs min-h-screen flex flex-col overflow-x-hidden">
    <Header />
    <main className="grow">{children}</main>
    <Footer />
  </div>
);

export default Layout;
