import React from 'react';
import { Card } from '../ui/Card';

export function Team() {
  return (
    <section className="py-24 bg-bg-alt relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-light border border-primary/20 text-primary text-sm font-bold mb-6">
            Pengembang Platform
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-dark mb-4 tracking-tight">
            AgroLogic Intelligence
          </h2>
          <p className="text-lg text-gray-600 font-medium">
            Telkom University Surabaya
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
          <TeamCard 
            initials="MF"
            name="Muhammad Fisabilillah"
            role="Lead System Architect"
            univ="Telkom University Surabaya"
          />
          <TeamCard 
            initials="AT"
            name="Anggota Tim"
            role="Product & UI/UX Specialist"
            univ="Telkom University Surabaya"
          />
        </div>
      </div>
    </section>
  );
}

function TeamCard({ initials, name, role, univ }) {
  return (
    <Card className="w-full sm:w-[calc(50%-1rem)] max-w-sm flex flex-col items-center text-center hover:shadow-xl hover:border-primary/30 transition-all duration-300 group">
      <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold font-heading mb-6 shadow-md border-4 border-surface-light group-hover:scale-110 transition-transform duration-300">
        {initials}
      </div>
      <h3 className="text-xl font-bold font-heading text-dark mb-2">{name}</h3>
      <div className="text-primary font-semibold text-sm mb-4 bg-surface-light px-4 py-1.5 rounded-full">{role}</div>
      <p className="text-sm text-gray-500 font-medium">
        {univ}
      </p>
    </Card>
  );
}
