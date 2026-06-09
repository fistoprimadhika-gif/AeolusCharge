'use client';
import TopBar from './TopBar';
import BottomNav from './BottomNav';

export default function AppShell({ children, showBottomNav = true, showBack = false, title, topBarLeft, topBarRight, showAvatar = true }) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        showBack={showBack}
        title={title}
        leftContent={topBarLeft}
        rightContent={topBarRight}
        showAvatar={showAvatar}
      />
      <main className={`flex-1 pt-14 ${showBottomNav ? 'pb-20' : 'pb-6'} max-w-md mx-auto w-full`}>
        {children}
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}
