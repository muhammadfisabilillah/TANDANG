import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Factory, Archive, Receipt, ScrollText, Share2 } from 'lucide-react';

export function ScoreExplainer() {
  const pillars = [
    { name: "Kapasitas Produksi", weight: "30%", icon: <Factory className="w-5 h-5" />, value: 85, color: "bg-primary" },
    { name: "Konsistensi Stok", weight: "25%", icon: <Archive className="w-5 h-5" />, value: 75, color: "bg-primary" },
    { name: "Rekam Jejak Keuangan", weight: "20%", icon: <Receipt className="w-5 h-5" />, value: 60, color: "bg-amber-500" },
    { name: "Kepatuhan Regulasi", weight: "15%", icon: <ScrollText className="w-5 h-5" />, value: 90, color: "bg-primary" },
    { name: "Jaringan Distribusi", weight: "10%", icon: <Share2 className="w-5 h-5" />, value: 45, color: "bg-accent" }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-dark mb-6 tracking-tight">
              Anatomi <span className="text-primary">TANDANG Score</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Algoritma kami mengevaluasi 5 pilar utama untuk menghasilkan skor objektif yang menentukan kelayakan UMKM untuk menyuplai program Makan Bergizi Gratis.
            </p>
            
            <div className="flex gap-4 flex-wrap mb-10">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-accent"></div>
                <span className="text-sm font-semibold text-gray-700">0-49: Belum Eligible</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                <span className="text-sm font-semibold text-gray-700">50-69: Proses</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary"></div>
                <span className="text-sm font-semibold text-gray-700">70-100: Eligible</span>
              </div>
            </div>
            
            <div className="bg-surface-light rounded-2xl p-6 border border-primary/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="text-sm font-bold text-primary mb-2 uppercase tracking-wider relative z-10">Output Skor</div>
              <div className="text-4xl lg:text-5xl font-black font-heading text-dark flex items-end gap-3 mb-2 relative z-10">
                71 <Badge variant="success" className="mb-2 text-sm px-3 py-1">Eligible MBG</Badge>
              </div>
              <p className="text-sm text-gray-700 relative z-10 font-medium">Contoh simulasi skor untuk "UD Berkah Tani Makmur"</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <Card className="p-6 md:p-8 border-t-4 border-t-primary">
              <h3 className="text-xl font-bold font-heading text-dark mb-8 border-b border-gray-100 pb-4">
                Komposisi Penilaian
              </h3>
              <div className="space-y-6">
                {pillars.map((pillar, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="text-gray-400 group-hover:text-primary transition-colors">{pillar.icon}</div>
                        <span className="font-semibold text-dark">{pillar.name}</span>
                      </div>
                      <span className="text-sm text-gray-500 font-medium">Bobot: {pillar.weight}</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${pillar.color} transition-all duration-1000 ease-out`} 
                        style={{ width: `${pillar.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
