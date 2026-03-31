
        import React, { useEffect, useState } from "react";
import SidebarNav from "./SidebarNav";
import HeaderBar from "./HeaderBar";
import { HomeIcon, UserCircleIcon, CalendarIcon, CheckIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const [theme, setTheme] = useState(typeof document !== 'undefined' ? (document.documentElement.getAttribute('data-theme') || 'dark') : 'dark');
  const [notifications, setNotifications] = useState(0);

  const navRoutes = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/signup', label: 'Sign up', icon: UserCircleIcon },
  { to: '/appointment', label: 'Appointment', icon: CalendarIcon },
  { to: '/confirmation', label: 'Confirmation', icon: CheckIcon }
  ];

  useEffect(() => {
  if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-theme', theme);
  }
  }, [theme]);

  function handleToggleTheme(next) {
  setTheme(next === 'light' ? 'light' : 'dark');
  }

  function handleSearch(q) {
  // placeholder search handler
  console.log('search:', q);
  }

        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="grid" style={{gridTemplateColumns: '260px 1fr', minHeight: '100vh'}}>
    <aside className="border-r border-[var(--color-border)] hidden md:block">
    <SidebarNav projectName="Clinic Appointment Request App" routes={navRoutes} />
    </aside>

    <div className="flex flex-col min-w-0">
    <HeaderBar onSearch={handleSearch} onToggleTheme={handleToggleTheme} notificationsCount={notifications} />
    <main className="flex-1 p-6 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
