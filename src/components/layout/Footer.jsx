import React from 'react';

export function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-gray-800" id="kontak">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold font-heading">TANDANG</span>
              <span className="w-2.5 h-2.5 rounded-full bg-primary mt-1"></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Infrastruktur Analitik untuk Kedaulatan Ekonomi Rakyat. Mengakselerasi jangkauan program Makan Bergizi Gratis melalui validasi UMKM dan koperasi.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-xs font-semibold text-gray-300 border border-white/10">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(232,84,58,0.8)]"></div>
              TANDANG v1.0 — Hackathon Build
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-heading mb-4 text-white">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Tentang TANDANG</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">TANDANG Score</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Koperasi Desa Merah Putih</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-heading mb-4 text-white">Sumber Daya</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Dokumentasi (Mock)</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">GitHub Repository (Mock)</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Kontak Tim</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2025 AgroLogic Intelligence · Telkom University Surabaya
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privasi</a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
