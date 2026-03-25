import React from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Download, CheckCircle, ShieldCheck } from 'lucide-react';

const radarData = [
  { subject: 'Kapasitas Produksi', A: 85, fullMark: 100 },
  { subject: 'Konsistensi Stok', A: 75, fullMark: 100 },
  { subject: 'Rekam Jejak Keuangan', A: 60, fullMark: 100 },
  { subject: 'Kepatuhan Regulasi', A: 90, fullMark: 100 },
  { subject: 'Jaringan Distribusi', A: 45, fullMark: 100 },
];

export function ReportTab() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      <div className="space-y-6">
        <Card className="p-8 border-t-8 border-t-primary shadow-xl h-full flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-black font-heading text-dark tracking-tight">UD Berkah Tani Makmur</h3>
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
              <p className="text-gray-500 font-semibold text-sm tracking-wide">ID UMKM: UM-001 • Petani Padi, Surabaya</p>
            </div>
            <Badge variant="success" className="text-sm px-4 py-1.5 shadow-sm">Eligible</Badge>
          </div>

          <div className="flex items-center gap-6 mb-8 bg-surface-light p-6 rounded-2xl border border-primary/20 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/40 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="text-center shrink-0 relative z-10">
              <div className="text-sm font-bold text-primary uppercase tracking-widest mb-1">TANDANG Score</div>
              <div className="text-6xl font-black font-heading text-dark">71</div>
            </div>
            <div className="w-px h-16 bg-primary/20 relative z-10"></div>
            <div className="relative z-10">
              <p className="text-sm text-gray-700 leading-relaxed font-semibold">
                UMKM ini <span className="text-primary font-bold">telah memenuhi</span> standar minimal untuk menyuplai program Makan Bergizi Gratis melalui SPPG terdekat.
              </p>
            </div>
          </div>

          <div className="space-y-5 flex-1">
            <h4 className="font-bold text-dark font-heading text-lg">Rekomendasi Tindakan:</h4>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 font-medium leading-relaxed">Peningkatan kapasitas produksi sangat baik, pertahankan standar produksi harian berjalan.</span>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div></div>
                <span className="text-sm text-gray-600 font-medium leading-relaxed">Perlu perluasan jaringan distribusi mikro dengan mengintegrasikan 2 koperasi desa tambahan.</span>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div></div>
                <span className="text-sm text-gray-600 font-medium leading-relaxed">Lengkapi dokumen NPWP badan usaha sebelum penutupan kuartal ketiga.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4 shrink-0">
            <Button className="w-full flex gap-2 font-bold shadow-md">
              <Download className="w-4 h-4" /> Unduh Laporan PDF
            </Button>
            <Button variant="outline" className="w-full font-bold">
              Kirim ke Mitra SPPG
            </Button>
          </div>
        </Card>
      </div>

      <Card className="p-8 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-xl h-full">
        <div className="text-center mb-6">
          <h4 className="font-bold text-xl font-heading text-dark mb-1">Analisis Dimensi TANDANG</h4>
          <p className="text-sm text-gray-500 font-medium">Pemetaan 5 variabel penilaian utama UMKM</p>
        </div>
        <div className="h-[450px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#334155', fontSize: 13, fontWeight: 700 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8' }} />
              <Radar name="Skor UMKM" dataKey="A" stroke="#1D7A52" strokeWidth={4} fill="#1D7A52" fillOpacity={0.15} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
