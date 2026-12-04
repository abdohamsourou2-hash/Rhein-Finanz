import React from 'react';
import { Award, Building2, MapPin } from 'lucide-react';
import { GoogleRating } from './GoogleRating';

export const ProofBar: React.FC = () => {
  return (
    <section
      aria-label="Vertrauen und Kennzahlen"
      className="bg-white border-b border-gray-200 py-5 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Google Bewertung */}
          <div className="flex items-center gap-3 bg-[#F8F9FA] border border-gray-200 rounded-xl px-4 py-3.5">
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#5a6270] uppercase tracking-wider mb-1">
                Kundenbewertung
              </div>
              <GoogleRating theme="light" size="md" />
            </div>
          </div>

          {/* Erfahrung */}
          <div className="flex items-center gap-3 bg-[#F8F9FA] border border-gray-200 rounded-xl px-4 py-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#9c8016]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1E2229] leading-snug">
                Über 15 Jahre Bankerfahrung
              </div>
              <div className="text-sm text-[#4A505C]">
                Gelernter Bankkaufmann
              </div>
            </div>
          </div>

          {/* Darlehensgeber */}
          <div className="flex items-center gap-3 bg-[#F8F9FA] border border-gray-200 rounded-xl px-4 py-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-[#9c8016]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1E2229] leading-snug">
                Über 400 Darlehensgeber
              </div>
              <div className="text-sm text-[#4A505C]">
                Unabhängiger Zinsvergleich
              </div>
            </div>
          </div>

          {/* Standort */}
          <div className="flex items-center gap-3 bg-[#F8F9FA] border border-gray-200 rounded-xl px-4 py-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#9c8016]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1E2229] leading-snug">
                Persönlich in Meckenheim
              </div>
              <div className="text-sm text-[#4A505C]">
                Für Bonn &amp; Rhein-Sieg-Kreis
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
