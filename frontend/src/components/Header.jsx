import { Menu } from 'lucide-react';
import { Bell, Search } from 'lucide-react';

export const Header = ({ onMenuToggle }) => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 lg:px-6">
      <button
        onClick={onMenuToggle}
        className="p-2 rounded-lg hover:bg-gray-100 lg:hidden"
      >
        <Menu className="w-6 h-6 text-gray-600" />
      </button>

      <div className="flex-1 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900 hidden lg:block">
          Grading System
        </h1>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 w-64 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;