import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { Search, Filter, Download } from 'lucide-react';

const mockData = [
  { id: 'UM-001', name: 'UD Berkah Tani Makmur', category: 'Petani Padi', location: 'Surabaya', score: 85, status: 'Eligible' },
  { id: 'UM-002', name: 'CV Sari Bumi Nusantara', category: 'Sayuran Organik', location: 'Malang', score: 91, status: 'Eligible' },
  { id: 'UM-003', name: 'Kelompok Tani Sido Mulyo', category: 'Peternak Ayam', location: 'Sidoarjo', score: 72, status: 'Eligible' },
  { id: 'UM-004', name: 'UMKM Dapur Ibu Sari', category: 'Kuliner Lokal', location: 'Mojokerto', score: 65, status: 'Proses' },
  { id: 'UM-005', name: 'Peternakan Jaya Abadi', category: 'Peternak Sapi', location: 'Bojonegoro', score: 48, status: 'Belum Eligible' },
  { id: 'UM-006', name: 'Koperasi Mina Sentosa', category: 'Olahan Ikan', location: 'Gresik', score: 78, status: 'Eligible' },
  { id: 'UM-007', name: 'Tani Jaya Kencana', category: 'Sayuran Organik', location: 'Malang', score: 55, status: 'Proses' },
  { id: 'UM-008', name: 'Beras Super Makmur', category: 'Petani Padi', location: 'Jombang', score: 88, status: 'Eligible' },
];

export function UMKMListTab() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = mockData.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="p-0 overflow-hidden flex flex-col h-[700px] border border-gray-200 shadow-xl shadow-gray-200/50">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-gradient-to-r from-white to-gray-50">
        <div>
          <h3 className="text-xl font-bold font-heading text-dark mb-1">Data UMKM Tervalidasi</h3>
          <p className="text-sm font-medium text-gray-500">Kelola dan pantau skor kelayakan suplai MBG</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Cari nama, lokasi, kategori..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-dark focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all shadow-sm" 
            />
          </div>
          <button className="flex items-center justify-center w-10 h-10 border border-gray-200 bg-white rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors shadow-sm">
            <Filter className="w-4 h-4" />
          </button>
          <button className="items-center justify-center w-10 h-10 border border-gray-200 bg-white rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors shadow-sm hidden sm:flex">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto overflow-y-auto flex-1 bg-white relative">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="sticky top-0 bg-gray-50 shadow-sm z-10">
            <tr className="text-gray-500 text-xs font-bold uppercase tracking-wider">
              <th className="p-5">Nama UMKM</th>
              <th className="p-5">Kategori</th>
              <th className="p-5">Lokasi</th>
              <th className="p-5 text-center">Score</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredData.length > 0 ? filteredData.map((row) => (
              <tr key={row.id} className="hover:bg-surface-light/40 transition-colors duration-200 group">
                <td className="p-5">
                  <div className="font-bold font-heading text-dark group-hover:text-primary transition-colors text-base">{row.name}</div>
                  <div className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">{row.id}</div>
                </td>
                <td className="p-5 text-gray-600">
                  <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-100 text-xs font-semibold text-gray-600 group-hover:bg-white border border-transparent group-hover:border-gray-200 transition-colors">
                    {row.category}
                  </div>
                </td>
                <td className="p-5 font-medium text-gray-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span> {row.location}
                </td>
                <td className="p-5 text-center">
                  <span className={`font-black font-heading text-xl ${row.score >= 70 ? 'text-green-600' : row.score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                    {row.score}
                  </span>
                </td>
                <td className="p-5">
                  <Badge variant={row.score >= 70 ? 'success' : row.score >= 50 ? 'warning' : 'danger'} className="px-3 py-1 shadow-sm">
                    {row.status}
                  </Badge>
                </td>
                <td className="p-5 text-right">
                  <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold rounded-lg border-gray-200 text-gray-600 hover:text-primary hover:border-primary/50 hover:bg-surface-light">Detail Profil</Button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="p-16 text-center text-gray-500 bg-gray-50/50">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 text-gray-400">
                    <Search className="w-8 h-8" />
                  </div>
                  <p className="text-base font-medium">Tidak ada data yang ditemukan.</p>
                  <p className="text-sm mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-5 border-t border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium text-gray-500">
        <div>Menampilkan <span className="text-dark font-bold">{filteredData.length}</span> dari <span className="text-dark font-bold">{mockData.length}</span> entri</div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-50 transition-colors font-semibold" disabled>Sebelumnnya</button>
          <button className="px-4 py-2 rounded-lg border border-primary bg-primary text-white font-bold shadow-md shadow-primary/20">1</button>
          <button className="px-4 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-colors font-semibold">2</button>
          <button className="px-4 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-colors font-semibold text-dark">Selanjutnya</button>
        </div>
      </div>
    </Card>
  );
}
