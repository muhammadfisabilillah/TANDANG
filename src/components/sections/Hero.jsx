import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-bg-alt z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D7A5215_1px,transparent_1px),linear-gradient(to_bottom,#1D7A5215_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_20%,transparent_100%)]"></div>
        {/* Decorative Blobs */}
        <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-surface-light rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-[#fcdbd6] rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light border border-primary/20 text-primary text-sm font-bold mb-8 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              Validasi 66 Juta UMKM Indonesia
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-bold text-dark font-heading leading-tight md:leading-[1.1] mb-6 tracking-tight">
              Infrastruktur Analitik untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">66 Juta UMKM</span> Indonesia
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              TANDANG mengakselerasi integrasi UMKM ke ekosistem Koperasi Desa Merah Putih dan program Makan Bergizi Gratis melalui TANDANG Score.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={() => scrollTo('dashboard')} size="lg" className="w-full sm:w-auto text-lg px-8">
                Lihat Demo Dashboard
              </Button>
              <Button onClick={() => scrollTo('tentang')} variant="ghost" size="lg" className="w-full sm:w-auto text-lg px-8">
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>

          {/* Floating Stats */}
          <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-500 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <StatCard number="66" suffix=" Juta" label="UMKM Tervalidasi" delay={100} />
            <StatCard number="80.000" suffix="+" label="Koperasi Desa" delay={200} />
            <StatCard number="8" suffix="%" label="Target Pertumbuhan Ekonomi" delay={300} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ number, suffix, label, delay }) {
  return (
    <div className="bg-white/90 backdrop-blur-md border border-gray-100/60 rounded-2xl p-6 shadow-xl shadow-primary/5 hover:-translate-y-2 transition-transform duration-300">
      <div className="text-5xl font-black font-heading text-dark mb-2 tracking-tight">
        {number}<span className="text-primary">{suffix}</span>
      </div>
      <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}
