import { Menu, Bell, Search } from 'lucide-react';
import { useState } from 'react';

const Navbar = ({ onMenuClick }) => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-bg/80 backdrop-blur-xl border-b border-surface-border">
      {/* Left: Menu button (mobile) */}
      <button
        onClick={onMenuClick}
        className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-raised transition-colors lg:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search jobs, companies..."
            className="w-full bg-surface border border-surface-border rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Right: Notifications */}
      <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-surface-raised transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
      </button>
    </header>
  );
};

export default Navbar;
