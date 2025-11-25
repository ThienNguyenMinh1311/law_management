import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileText, 
  Bot, 
  LogOut, 
  Settings, 
  Scale, 
  Menu,
  X
} from 'lucide-react';
import { User } from '../types';
import { EmployeeManager } from './dashboard/EmployeeManager';
import { DocumentRepo } from './dashboard/DocumentRepo';
import { AdminChatbot } from './dashboard/AdminChatbot';

interface AdminDashboardProps {
  user: User | null;
  onLogout: () => void;
}

type Tab = 'employees' | 'documents' | 'chatbot' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('employees');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'employees', label: 'Quản lý nhân viên', icon: Users },
    { id: 'documents', label: 'Kho tài liệu', icon: FileText },
    { id: 'chatbot', label: 'Trợ lý AI', icon: Bot },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-brand-900 text-white shadow-xl z-20">
        <div className="p-6 border-b border-brand-800 flex items-center gap-3">
          <div className="p-1.5 bg-white/10 rounded-lg">
            <Scale className="h-6 w-6 text-gold-500" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-wide">LEXGUARD</h1>
            <p className="text-[10px] text-brand-300 tracking-widest uppercase">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 space-y-1 px-4">
          <p className="px-4 text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">Modules</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-brand-800 text-white shadow-lg shadow-brand-900/50 translate-x-1' 
                  : 'text-brand-200 hover:bg-brand-800/50 hover:text-white'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'text-gold-500' : ''} />
              {item.label}
            </button>
          ))}
          
          <p className="px-4 text-xs font-semibold text-brand-400 uppercase tracking-wider mt-8 mb-2">Hệ thống</p>
          <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === 'settings' 
                  ? 'bg-brand-800 text-white shadow-lg shadow-brand-900/50 translate-x-1' 
                  : 'text-brand-200 hover:bg-brand-800/50 hover:text-white'
              }`}
            >
              <Settings size={18} />
              Cài đặt
            </button>
        </nav>

        <div className="p-4 border-t border-brand-800">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-brand-950/50 mb-3">
             <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center text-xs font-bold text-white border border-brand-600">
                {user?.name.charAt(0) || 'A'}
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                <p className="text-xs text-brand-400 truncate">Administrator</p>
             </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-brand-300 hover:text-white hover:bg-red-500/10 hover:bg-brand-800 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden absolute top-0 left-0 w-full bg-brand-900 text-white z-20 flex items-center justify-between p-4 shadow-md">
         <div className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-gold-500" />
            <span className="font-serif font-bold">LEXGUARD</span>
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
            {isMobileMenuOpen ? <X /> : <Menu />}
         </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="absolute right-0 top-0 h-full w-64 bg-brand-900 p-4 shadow-xl" onClick={e => e.stopPropagation()}>
                <nav className="space-y-2 mt-12">
                    {menuItems.map((item) => (
                        <button
                        key={item.id}
                        onClick={() => {
                            setActiveTab(item.id as Tab);
                            setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg ${
                            activeTab === item.id ? 'bg-brand-800 text-white' : 'text-brand-200'
                        }`}
                        >
                        <item.icon size={18} />
                        {item.label}
                        </button>
                    ))}
                    <div className="h-px bg-brand-800 my-4"></div>
                    <button 
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-300"
                    >
                        <LogOut size={18} />
                        Đăng xuất
                    </button>
                </nav>
            </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-white/50 relative">
        {/* Top bar purely for visuals or breadcrumbs if needed */}
        <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8 lg:mt-0 mt-16">
            <h2 className="text-xl font-serif font-bold text-brand-900">
                {menuItems.find(i => i.id === activeTab)?.label || (activeTab === 'settings' ? 'Cài đặt hệ thống' : '')}
            </h2>
            <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full"
            >
                {activeTab === 'employees' && <EmployeeManager />}
                {activeTab === 'documents' && <DocumentRepo />}
                {activeTab === 'chatbot' && <AdminChatbot />}
                {activeTab === 'settings' && (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                        <Settings size={48} className="mb-4 opacity-50" />
                        <p>Chức năng cài đặt đang được phát triển.</p>
                    </div>
                )}
            </motion.div>
        </div>
      </main>
    </div>
  );
};