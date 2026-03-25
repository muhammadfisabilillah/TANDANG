import React from 'react';

export function ImpactStats() {
  return (
    <section className="py-24 bg-dark relative text-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,#1D7A52,transparent_50%)]"></div>
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,#E8543A,transparent_50%)]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 tracking-tight leading-tight">
            Mendukung Target <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-300">Pertumbuhan Ekonomi 8%</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400">
            Dampak proyeksi implementasi TANDANG dalam ekosistem Koperasi Desa Merah Putih.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ImpactCard number="Rp 450T" label="Potensi Transaksi UMKM" />
          <ImpactCard number="2.3 Juta" label="Lapangan Kerja Digital" />
          <ImpactCard number="514" label="Kab/Kota Terjangkau" />
          <ImpactCard number="35%" label="Efisiensi Rantai Pasok" />
        </div>
      </div>
    </section>
  );
}

function ImpactCard({ number, label }) {
  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center hover:bg-white/10 transition-colors duration-300">
      <div className="text-4xl md:text-5xl font-black font-heading text-white mb-3 tracking-tight">
        {number}
      </div>
      <div className="text-sm font-semibold text-primary uppercase tracking-wider">{label}</div>
    </div>
  );
}
