import React from 'react';
import { FileEdit, Activity, Network, Truck } from 'lucide-react';

export function SolutionSteps() {
  const steps = [
    {
      num: "01",
      title: "Input Data",
      desc: "UMKM menginput catatan harian (produksi, penjualan, stok) melalui interface sederhana.",
      icon: <FileEdit className="w-6 h-6" />
    },
    {
      num: "02",
      title: "TANDANG Score",
      desc: "Mesin analitik agnostik memvalidasi kapasitas niaga dan mencetak skor kelayakan.",
      icon: <Activity className="w-6 h-6" />
    },
    {
      num: "03",
      title: "Matching",
      desc: "Platform mencocokkan UMKM terverifikasi dengan SPPG atau Koperasi Desa terdekat.",
      icon: <Network className="w-6 h-6" />
    },
    {
      num: "04",
      title: "Supply Chain",
      desc: "UMKM tersertifikasi mulai menyuplai kebutuhan MBG secara agregat dan transparan.",
      icon: <Truck className="w-6 h-6" />
    }
  ];

  return (
    <section id="fitur" className="py-24 bg-bg-main relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-dark mb-6 tracking-tight">
            Bagaimana <span className="text-primary">TANDANG</span> Bekerja
          </h2>
          <p className="text-lg text-gray-600">
            Alur end-to-end yang menjembatani data mikro di lapangan dengan kebutuhan makro program nasional.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[4.5rem] left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/20 shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-6 relative z-10 group-hover:rotate-6">
                  {step.icon}
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 max-w-xs w-full hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col">
                  <div className="text-sm font-bold text-gray-400 mb-2 font-heading tracking-widest">LANGKAH {step.num}</div>
                  <h3 className="text-lg font-bold font-heading text-dark mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
