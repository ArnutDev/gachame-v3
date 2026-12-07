import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SiteNoticeModal from './SiteNoticeModal';
import { GachaProvider } from '../context/GachaContext';

export default function Layout() {
  const [isNoticeOpen, setIsNoticeOpen] = useState(true);

  return (
    <GachaProvider>
      <div className="app-layout">
        <Header />
        <main className="app-main-content">
          <div className="main-container">
            <Outlet />
          </div>
        </main>
        <Footer />
        <SiteNoticeModal
          isOpen={isNoticeOpen}
          onClose={() => setIsNoticeOpen(false)}
        />
      </div>
    </GachaProvider>
  );
}
