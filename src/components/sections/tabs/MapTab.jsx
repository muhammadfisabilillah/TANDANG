import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { MapPin, Navigation2 } from 'lucide-react';

const cityData = [
  { name: 'Surabaya', x: '65%', y: '35%', eligible: 450, proses: 120, belum: 30, color: 'bg-primary' },
  { name: 'Sidoarjo', x: '65%', y: '45%', eligible: 210, proses: 85, belum: 15, color: 'bg-primary' },
  { name: 'Gresik', x: '60%', y: '25%', eligible: 180, proses: 60, belum: 20, color: 'bg-primary' },
  { name: 'Malang', x: '58%', y: '70%', eligible: 320, proses: 150, belum: 45, color: 'bg-amber-500' },
  { name: 'Mojokerto', x: '50%', y: '42%', eligible: 95, proses: 40, belum: 10, color: 'bg-primary' },
  { name: 'Jombang', x: '42%', y: '45%', eligible: 110, proses: 55, belum: 12, color: 'bg-primary' },
  { name: 'Bojonegoro', x: '25%', y: '30%', eligible: 85, proses: 120, belum: 40, color: 'bg-amber-500' }
];

export function MapTab() {
  const [activeCity, setActiveCity] = useState(cityData[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[650px]">
      <Card className="lg:col-span-2 p-0 overflow-hidden relative bg-[#eff6ff] border border-blue-100 shadow-xl shadow-blue-900/5">
        <div className="absolute top-6 left-6 z-10 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white max-w-sm">
          <h3 className="font-bold font-heading text-dark text-lg mb-1">Peta Sebaran SPPG</h3>
          <p className="text-sm text-gray-500 mb-5 font-medium">Konsentrasi UMKM tervalidasi di Jawa Timur</p>
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_8px_rgba(29,122,82,0.6)]"></span>
              <span className="text-gray-700 font-bold">Eligible MBG (≥70)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>
              <span className="text-gray-700 font-bold">Proses Verifikasi (50-69)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
              <span className="text-gray-700 font-bold">Belum Eligible (&lt;50)</span>
            </div>
          </div>
        </div>

        {/* Mock SVG Map Background */}
        <div className="absolute inset-0 opacity-40">
          <svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
            <path d="M100 200 Q 150 150 200 180 T 300 150 T 400 200 T 500 150 T 600 250 T 700 200 L 750 400 Q 650 450 500 500 T 300 450 T 150 400 Z" fill="#BFDBFE" stroke="#60A5FA" strokeWidth="2" strokeLinejoin="round" />
            <path d="M250 250 Q 300 200 400 250 T 500 350 T 350 400 T 250 350 Z" fill="#93C5FD" stroke="#3B82F6" strokeWidth="1" strokeLinejoin="round" opacity="0.5" />
          </svg>
        </div>

        {/* Map Dots */}
        {cityData.map((city, idx) => (
          <button 
            key={idx}
            className={`absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center transition-transform hover:scale-150 z-20 cursor-pointer ${activeCity.name === city.name ? 'scale-150 z-30' : ''}`}
            style={{ left: city.x, top: city.y }}
            onClick={() => setActiveCity(city)}
          >
            <span className={`absolute w-full h-full rounded-full ${city.color} opacity-40 animate-ping`}></span>
            <span className={`relative w-4 h-4 rounded-full ${city.color} border-2 border-white shadow-lg`}></span>
          </button>
        ))}
      </Card>

      <div className="lg:col-span-1">
        <Card className="h-full border-t-8 border-t-primary p-8 flex flex-col shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-surface-light text-primary flex items-center justify-center mb-6 shadow-sm">
            <MapPin className="w-7 h-7" />
          </div>
          
          <h3 className="text-3xl font-black font-heading text-dark mb-1 tracking-tight">{activeCity.name}</h3>
          <p className="text-sm text-gray-500 font-semibold mb-8 uppercase tracking-widest">Data Agregat Wilayah</p>

          <div className="space-y-4 flex-1">
            <div className="bg-green-50 rounded-2xl p-5 border border-green-100 flex items-center justify-between transition-transform hover:scale-105">
              <div>
                <div className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Eligible MBG</div>
                <div className="text-4xl font-black font-heading text-dark">{activeCity.eligible} <span className="text-sm text-gray-400 font-semibold">UMKM</span></div>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center text-green-700 shadow-sm">
                <Navigation2 className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100 flex items-center justify-between transition-transform hover:scale-105">
              <div>
                <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Proses (Skor 50-69)</div>
                <div className="text-4xl font-black font-heading text-dark">{activeCity.proses} <span className="text-sm text-gray-400 font-semibold">UMKM</span></div>
              </div>
            </div>

            <div className="bg-red-50 rounded-2xl p-5 border border-red-100 flex items-center justify-between transition-transform hover:scale-105">
              <div>
                <div className="text-xs font-bold text-red-600 uppercase tracking-widest mb-1">Belum Eligible (&lt;50)</div>
                <div className="text-4xl font-black font-heading text-dark">{activeCity.belum} <span className="text-sm text-gray-400 font-semibold">UMKM</span></div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 mt-6 relative overflow-hidden rounded-2xl bg-gray-50 p-5 mt-auto">
            <div className="absolute right-0 top-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider relative z-10">Total Supply Capacity</div>
            <div className="text-2xl font-black font-heading text-primary w-full relative z-10">
              Rp {((activeCity.eligible * 2.5 + activeCity.proses * 0.5) * 10).toLocaleString('id-ID')} Juta <span className="text-sm text-gray-600 font-medium">/ Hari</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
