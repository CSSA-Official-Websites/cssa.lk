import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="landing">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
