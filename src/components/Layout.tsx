import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, LineChart, ShoppingCart, LogOut, Users } from 'lucide-react';
import { auth } from '../lib/firebase';
import { User } from 'firebase/auth';

export default function Layout({ user }: { user: User }) {
  const location = useLocation();

  const handleLogout = () => {
    auth.signOut();
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Product Analysis', path: '/analysis', icon: LineChart },
    { name: 'Sourcing & Deals', path: '/sourcing', icon: ShoppingCart },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar Navigation */}
      <nav className="w-64 bg-white border-r border-slate-200 flex flex-col p-6 hidden md:flex">
        <div className="text-xl font-bold text-blue-600 mb-10 flex items-center gap-2">
          <ShoppingCart className="w-6 h-6" /> SmartVendor AI
        </div>
        
        <div className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold overflow-hidden">
              {user.photoURL ? <img src={user.photoURL} alt="Profile" /> : user.email?.[0].toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden text-sm">
              <span className="font-semibold truncate">{user.displayName || 'Vendor'}</span>
              <span className="text-slate-500 text-xs truncate">{user.email}</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-500 hover:text-red-500 text-sm font-medium px-2 py-1"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <Outlet />
      </main>

      {/* Mobile nav (simple bottom bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link key={item.path} to={item.path} className={`p-2 rounded-lg ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
              <Icon className="w-6 h-6" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
