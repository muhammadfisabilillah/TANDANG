import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { LayoutDashboard, Users, Store, FileText, Settings, Search, Bell, Map as MapIcon, BarChart2 } from 'lucide-react';
import { DashboardTab } from './tabs/DashboardTab';
import { UMKMListTab } from './tabs/UMKMListTab';
import { MapTab } from './tabs/MapTab';
import { ReportTab } from './tabs/ReportTab';

export function DashboardDemo() {
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, list, map, report

  return (
    <section id="dashboard" className="py-24 bg-bg-alt relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-light border border-primary/20 text-primary text-sm font-bold mb-6 hover:scale-105 transition-transform">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Live Preview
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-dark mb-6 tracking-tight">
            Interactive <span className="text-primary">Dashboard</span> Demo
          </h2>
          <p className="text-lg text-gray-600">
            Pusat kendali TANDANG untuk memantau data aggregat dan analitik Sentra PPB/SPPG.
          </p>
        </div>

        {/* Browser Mockup Frame */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden shadow-primary/10 transition-all duration-500 hover:shadow-primary/20 hover:border-primary/20">
          {/* Mac-like Header */}
          <div className="h-12 bg-gray-50/80 backdrop-blur-sm border-b border-gray-200 flex items-center px-4 gap-2">
            <div className="flex gap-2 group cursor-pointer">
              <div className="w-3.5 h-3.5 rounded-full bg-red-400 group-hover:bg-red-500 transition-colors"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400 group-hover:bg-amber-500 transition-colors"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-green-400 group-hover:bg-green-500 transition-colors"></div>
            </div>
            <div className="mx-auto bg-white rounded-lg px-8 sm:px-32 py-1.5 text-xs text-gray-400 border border-gray-200 flex items-center gap-2 font-mono hidden md:flex">
              <span className="w-4 h-4 rounded text-gray-400">🔒</span>
              tandang-app.agrologic.id/dashboard
            </div>
          </div>

          <div className="flex h-[800px]">
            {/* Sidebar */}
            <div className="w-20 lg:w-64 bg-dark flex flex-col justify-between py-6 transition-all duration-300">
              <div>
                <div className="px-5 lg:px-6 mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-[#156040] flex items-center justify-center text-white font-bold font-heading shadow-lg shadow-primary/20 text-xl">T</div>
                  <span className="text-white font-bold font-heading text-xl hidden lg:block tracking-tight">TANDANG</span>
                </div>
                
                <nav className="space-y-2 px-3">
                  <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
                  <NavItem icon={<Users />} label="UMKM" />
                  <NavItem icon={<Store />} label="Koperasi" />
                  <NavItem icon={<FileText />} label="Laporan" />
                  <NavItem icon={<Settings />} label="Pengaturan" />
                </nav>
              </div>
              
              <div className="px-3">
                <div className="flex items-center gap-3 lg:px-3 py-2 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10">
                  <div className="w-10 h-10 rounded-full bg-surface-light border-2 border-primary text-primary flex items-center justify-center text-sm font-bold shrink-0">
                    AD
                  </div>
                  <div className="hidden lg:block overflow-hidden">
                    <div className="text-sm font-semibold text-white truncate">Admin SPPG</div>
                    <div className="text-xs truncate text-gray-400">admin@agrologic.id</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-gray-50/50 flex flex-col overflow-hidden">
              {/* Top Header */}
              <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0">
                <h2 className="text-lg font-bold font-heading text-dark hidden md:block">Ringkasan Niaga</h2>
                <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                  <div className="relative hidden md:block">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="Cari data UMKM..." className="pl-9 pr-4 py-2 bg-gray-100 border-none rounded-xl text-sm text-dark focus:ring-2 focus:ring-primary outline-none w-64 transition-shadow" />
                  </div>
                  <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-surface-light transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent border-2 border-white"></span>
                  </button>
                </div>
              </header>

              {/* In-app Tabs */}
              <div className="px-8 pt-6 pb-0 border-b border-gray-200 flex gap-6 overflow-x-auto no-scrollbar shrink-0 bg-white">
                <TabButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
                <TabButton active={activeTab === 'list'} onClick={() => setActiveTab('list')} icon={<Users className="w-4 h-4" />} label="Data UMKM" />
                <TabButton active={activeTab === 'map'} onClick={() => setActiveTab('map')} icon={<MapIcon className="w-4 h-4" />} label="Peta Sebaran" />
                <TabButton active={activeTab === 'report'} onClick={() => setActiveTab('report')} icon={<BarChart2 className="w-4 h-4" />} label="Detail Laporan" />
              </div>

              {/* Tab Content Area */}
              <div className="flex-1 overflow-y-auto p-4 md:p-8 relative bg-gray-50/30">
                <div className="max-w-7xl mx-auto h-full animate-in fade-in duration-500">
                  {activeTab === 'dashboard' && <DashboardTab />}
                  {activeTab === 'list' && <UMKMListTab />}
                  {activeTab === 'map' && <MapTab />}
                  {activeTab === 'report' && <ReportTab />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div className={`flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${active ? 'bg-primary/20 text-primary font-semibold' : 'text-gray-400 hover:text-white hover:bg-white/10 font-medium'}`}>
      <div className={`shrink-0 transition-transform group-hover:scale-110 ${active ? 'text-primary' : 'text-gray-400 group-hover:text-white'}`}>
        {React.cloneElement(icon, { className: 'w-5 h-5' })}
      </div>
      <span className="hidden lg:block text-sm">{label}</span>
      {active && <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-primary"></div>}
    </div>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 pb-4 border-b-2 px-1 text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer hover:-translate-y-0.5 ${active ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
    >
      <div className={active ? 'text-primary' : 'text-gray-400'}>{icon}</div> {label}
    </button>
  );
}
