import React from 'react';
import { Card } from '../ui/Card';
import { Database, Unlink, ShieldAlert } from 'lucide-react';

export function ProblemStatement() {
  return (
    <section id="tentang" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-dark mb-6 tracking-tight">
            Tantangan Integrasi Niaga
          </h2>
          <p className="text-lg text-gray-600">
            Kesenjangan data dan infrastruktur menghambat partisipasi UMKM dalam program strategis nasional seperti Makan Bergizi Gratis (MBG).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProblemCard 
            icon={<Database className="w-8 h-8 text-accent" />}
            title="UMKM Tak Terdata"
            description="Lebih dari 78% UMKM tidak memiliki catatan usaha digital yang terstandarisasi, menghambat akses pembiayaan dan pasar."
          />
          <ProblemCard 
            icon={<Unlink className="w-8 h-8 text-accent" />}
            title="Rantai Pasok Terputus"
            description="Ketidakmampuan menjaga konsistensi suplai kebutuhan pokok untuk program MBG akibat fragmentasi logistik desa."
          />
          <ProblemCard 
            icon={<ShieldAlert className="w-8 h-8 text-accent" />}
            title="Kapasitas Tak Tervalidasi"
            description="Tidak ada sistem scoring objektif untuk menilai kapasitas produksi dan kelayakan operasional UMKM secara realtime."
          />
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon, title, description }) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-accent bg-gradient-to-b from-red-50/30 to-white">
      <div className="w-16 h-16 rounded-2xl bg-red-100/50 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-heading text-dark mb-3">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </Card>
  );
}
