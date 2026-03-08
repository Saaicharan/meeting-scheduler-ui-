import React, { useEffect } from "react";
import { NavLink, Outlet } from "react-router";
import { Search, Settings, MoreHorizontal } from "lucide-react";

export function Layout() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="flex flex-col h-screen w-full bg-[#1b1b1b] text-white overflow-hidden" style={{ fontFamily: '"Segoe UI", -apple-system, BlinkMacSystemFont, system-ui, sans-serif' }}>
      {/* Teams Top Bar */}
      <header className="h-12 bg-[#292828] border-b border-[#3b3a39] flex items-center px-4 shrink-0 z-30 select-none" style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}>
        {/* Left: App icon + title */}
        <div className="flex items-center gap-3 min-w-[200px]">
          {/* Teams-style app icon */}
          <div className="w-7 h-7 rounded bg-[#6264a7] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="3" width="5" height="5" rx="1" fill="white" opacity="0.9" />
              <rect x="9" y="3" width="5" height="5" rx="1" fill="white" opacity="0.6" />
              <rect x="2" y="10" width="5" height="3" rx="1" fill="white" opacity="0.6" />
              <rect x="9" y="10" width="5" height="3" rx="1" fill="white" opacity="0.4" />
            </svg>
          </div>
          <span className="text-[13px] font-semibold text-white">Room Visibility</span>
        </div>

        {/* Center: Search bar */}
        <div className="flex-1 max-w-[480px] mx-auto">
          <div className="flex items-center gap-2 bg-[#3d3d3d] rounded px-3 py-[5px] cursor-text group hover:bg-[#4f4e4d] transition-colors">
            <Search size={14} className="text-[#8a8886] shrink-0" />
            <span className="text-[13px] text-[#8a8886]">Search rooms or meetings</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 min-w-[200px] justify-end">
          <button className="w-8 h-8 rounded flex items-center justify-center text-[#c8c6c4] hover:bg-[#3d3d3d] transition-colors">
            <Settings size={16} />
          </button>
          <button className="w-8 h-8 rounded flex items-center justify-center text-[#c8c6c4] hover:bg-[#3d3d3d] transition-colors">
            <MoreHorizontal size={16} />
          </button>
          {/* User avatar */}
          <div className="w-7 h-7 rounded-full bg-[#6264a7] flex items-center justify-center text-[11px] font-semibold text-white ml-2 cursor-pointer">
            PS
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Teams Left Rail */}
        <aside className="w-[68px] bg-[#201f1f] border-r border-[#3b3a39] flex flex-col items-center py-2 shrink-0 z-20">
          <nav className="flex-1 w-full flex flex-col items-center gap-0.5 mt-1">
            <NavItem to="/" label="Rooms" icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <rect x="11" y="4" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <rect x="2" y="11" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <rect x="11" y="11" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            } />
          </nav>

          {/* Bottom: help */}
          <div className="mt-auto pb-2">
            <button className="w-10 h-10 rounded flex items-center justify-center text-[#8a8886] hover:bg-[#3d3d3d] hover:text-[#c8c6c4] transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                <text x="8" y="11" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="600">?</text>
              </svg>
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#1b1b1b] relative overflow-hidden">
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center w-12 h-12 rounded text-[10px] font-semibold transition-all relative group ${
          isActive
            ? "text-[#7b83eb] bg-[#3d3d3d]/50"
            : "text-[#8a8886] hover:bg-[#3d3d3d] hover:text-[#c8c6c4]"
        }`
      }
      title={label}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-[10px] bottom-[10px] w-[3px] bg-[#6264a7] rounded-r-sm" />
          )}
          {icon}
          <span className="mt-0.5">{label}</span>
        </>
      )}
    </NavLink>
  );
}
