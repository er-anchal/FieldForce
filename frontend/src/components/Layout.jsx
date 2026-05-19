import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, FileText, LogOut, Users, BarChart2, Menu, X } from 'lucide-react';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 overflow-hidden">
      {/* Mobile/Tablet Sticky Header */}
      <header className="md:hidden flex items-center justify-between bg-white border-b px-4 py-3 z-30 shrink-0 shadow-sm">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none"
            aria-label="Open Sidebar"
          >
            <Menu size={24} />
          </button>
          <span className="text-xl font-bold text-blue-600">FieldForce</span>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-gray-700">{user?.username}</p>
          <p className="text-[10px] text-gray-500">{user?.role}</p>
        </div>
      </header>

      {/* Backdrop Overlay for Mobile/Tablet */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Drawer */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r shadow-sm flex flex-col h-full md:static md:translate-x-0 transition-transform duration-300 ease-in-out shrink-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-blue-600">FieldForce</h2>
            <p className="text-xs text-gray-500 mt-1">{user?.role} - {user?.username}</p>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
            aria-label="Close Sidebar"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto" onClick={() => setIsSidebarOpen(false)}>
          <Link to="/" className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors">
            <LayoutDashboard size={20} />
            <span className="font-medium text-sm">Dashboard</span>
          </Link>
          {user?.role === 'Admin' && (
            <Link to="/users" className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors">
              <Users size={20} />
              <span className="font-medium text-sm">User Management</span>
            </Link>
          )}
          <Link to="/tasks" className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors">
            <CheckSquare size={20} />
            <span className="font-medium text-sm">Tasks</span>
          </Link>
          <Link to="/logs" className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors">
            <FileText size={20} />
            <span className="font-medium text-sm">Activity Logs</span>
          </Link>
          {(user?.role === 'Admin' || user?.role === 'Auditor' || user?.role === 'Regional Manager' || user?.role === 'Team Leader') && (
            <Link to="/reports" className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors">
              <BarChart2 size={20} />
              <span className="font-medium text-sm">AI Reports</span>
            </Link>
          )}
        </nav>
        
        <div className="p-4 border-t">
          <button onClick={logout} className="flex items-center space-x-3 p-2.5 w-full rounded-lg hover:bg-red-50 text-red-600 transition-colors">
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
