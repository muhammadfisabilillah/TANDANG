import React from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { TrendingUp, Users, Store, CheckCircle2 } from 'lucide-react';

const scoreData = [
  { range: '0-10', count: 12 },
  { range: '11-20', count: 18 },
  { range: '21-30', count: 35 },
  { range: '31-40', count: 42 },
  { range: '41-50', count: 86 },
  { range: '51-60', count: 145 },
  { range: '61-70', count: 312 },
  { range: '71-80', count: 420 },
  { range: '81-90', count: 185 },
  { range: '91-100', count: 29 },
];

const trendData = [
  { month: 'Okt', supply: 0.8 },
  { month: 'Nov', supply: 1.2 },
  { month: 'Des', supply: 1.5 },
  { month: 'Jan', supply: 1.9 },
  { month: 'Feb', supply: 2.1 },
  { month: 'Mar', supply: 2.4 },
];

const recentActivities = [
  { id: 1, name: "UD Berkah Tani Makmur", time: "10 menit yang lalu", score: 85, status: "Eligible" },
  { id: 2, name: "Kelompok Tani Sido Mulyo", time: "1 jam yang lalu", score: 72, status: "Eligible" },
  { id: 3, name: "UMKM Dapur Ibu Sari", time: "3 jam yang lalu", score: 65, status: "Proses" },
  { id: 4, name: "CV Sari Bumi Nusantara", time: "5 jam yang lalu", score: 91, status: "Eligible" },
  { id: 5, name: "Peternakan Ayam Joyo", time: "1 hari yang lalu", score: 48, status: "Belum Eligible" },
];

export function DashboardTab() {
  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total UMKM Terdaftar" value="1,284" icon={<Users className="w-6 h-6 text-blue-500" />} trend="+12% bln ini" />
        <MetricCard title="UMKM Eligible (≥70)" value="847" icon={<CheckCircle2 className="w-6 h-6 text-green-500" />} trend="+5% mgg ini" />
        <MetricCard title="Koperasi Aktif" value="23" icon={<Store className="w-6 h-6 text-amber-500" />} trend="Stabil" />
        <MetricCard title="Total Suplai Bulan Ini" value="Rp 2.4M" icon={<TrendingUp className="w-6 h-6 text-primary" />} trend="+18% bln ini" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Charts */}
        <div className="xl:col-span-2 space-y-6">
          <Card className="p-6 h-[340px] flex flex-col hover:border-primary/20 transition-colors border-2 border-transparent hover:shadow-lg">
            <h3 className="text-base flex items-center gap-2 font-bold font-heading text-dark mb-4">
              Distribusi TANDANG Score
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <Tooltip 
                    cursor={{ fill: '#F9FAFB' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', fontWeight: 'bold' }}
                    itemStyle={{ color: '#1D7A52' }}
                  />
                  <Bar dataKey="count" name="Jumlah UMKM" fill="url(#colorUv)" radius={[6, 6, 0, 0]} maxBarSize={48}>
                    {/* Inject a gradient for the bar */}
                    {scoreData.map((entry, index) => {
                      const isHigh = parseInt(entry.range.split('-')[1]) >= 70;
                      const isMed = parseInt(entry.range.split('-')[1]) >= 50 && parseInt(entry.range.split('-')[1]) < 70;
                      return <cell key={`cell-${index}`} fill={isHigh ? '#1D7A52' : isMed ? '#F59E0B' : '#EF4444'} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6 h-[340px] flex flex-col hover:border-primary/20 transition-colors border-2 border-transparent hover:shadow-lg">
            <h3 className="text-base flex items-center gap-2 font-bold font-heading text-dark mb-4">
              Tren Suplai MBG 6 Bulan Terakhir (Miliar Rp)
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Line type="monotone" name="Suplai MBG" dataKey="supply" stroke="#E8543A" strokeWidth={4} dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 8, stroke: '#E8543A', strokeWidth: 2, fill: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Activity Feed */}
        <div className="xl:col-span-1">
          <Card className="h-full border-t-4 border-t-primary p-0 overflow-hidden flex flex-col shadow-lg shadow-primary/5">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gradient-to-br from-white to-gray-50/50">
              <h3 className="text-base font-bold font-heading text-dark">Aktivitas Mendaftar</h3>
              <button className="text-sm text-primary font-semibold hover:underline bg-primary/10 px-3 py-1 rounded-full">Lihat Semua</button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 bg-white">
              <div className="space-y-2">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-surface-light rounded-2xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-primary/20 relative">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-bold font-heading text-dark text-sm group-hover:text-primary transition-colors pr-2 leading-tight">{activity.name}</div>
                      <Badge variant={activity.score >= 70 ? 'success' : activity.score >= 50 ? 'warning' : 'danger'} className="shadow-sm">
                        {activity.score}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1.5 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary/50 transition-colors"></div>
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend }) {
  return (
    <Card className="p-6 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 border-2 border-transparent bg-gradient-to-br from-white to-gray-50/50 group">
      <div className="flex justify-between items-start mb-5">
        <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
          {icon}
        </div>
        <div className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">{trend}</div>
      </div>
      <div>
        <div className="text-sm font-semibold text-gray-500 mb-1 tracking-wide">{title}</div>
        <div className="text-4xl font-black font-heading text-dark tracking-tight">{value}</div>
      </div>
    </Card>
  );
}
