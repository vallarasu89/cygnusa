import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';

import brandMidasLogo from '@/assets/Trustee Logos/Picture1.png';
import airportzoLogo from '@/assets/Trustee Logos/Picture2.png';
import holidaySeasonzLogo from '@/assets/Trustee Logos/Picture3.png';
import mgmHotelsLogo from '@/assets/Trustee Logos/Picture4.png';
import academianLogo from '@/assets/Trustee Logos/Picture5.jpg';
import mediantLabsLogo from '@/assets/Trustee Logos/Picture6.png';
import buddyMentorLogo from '@/assets/Trustee Logos/Picture7.png';
import diyaAcademyLogo from '@/assets/Trustee Logos/Picture8.png';
import gozapLogo from '@/assets/Trustee Logos/Picture9.png';
import accessCxLogo from '@/assets/Trustee Logos/Picture10.jpg';
import coforgeLogo from '@/assets/Trustee Logos/Picture11.jpg';
import centumLogo from '@/assets/Trustee Logos/Picture12.png';
import rebusLogo from '@/assets/Trustee Logos/Picture13.jpg';
import yycLogo from '@/assets/Trustee Logos/Picture14.jpg';
import goldStakeLogo from '@/assets/Trustee Logos/Picture15.png';
import aaiLogo from '@/assets/Trustee Logos/Picture16.jpg';
import nitttrLogo from '@/assets/Trustee Logos/Picture17.png';
import niftLogo from '@/assets/Trustee Logos/Picture18.png';
import tvsLogo from '@/assets/Trustee Logos/Picture19.png';
import stellantisLogo from '@/assets/Trustee Logos/Picture20.png';
import agsLogo from '@/assets/Trustee Logos/Picture21.png';
import ognitronLogo from '@/assets/Trustee Logos/Picture22.png';
import watertecLogo from '@/assets/Trustee Logos/Picture23.png';
import tlcxLogo from '@/assets/Trustee Logos/tlcx-logo-fullcolor-1536x451.png';

interface ClientBrand {
  id: string;
  name: string;
  category: string;
  image: string;
}

const CLIENT_LOGOS: ClientBrand[] = [
  { id: 'tvs', name: 'TVS Group', category: 'Automotive & Mobility', image: tvsLogo },
  { id: 'stellantis', name: 'Stellantis', category: 'Global Automotive', image: stellantisLogo },
  { id: 'coforge', name: 'Coforge', category: 'Enterprise IT', image: coforgeLogo },
  { id: 'aai', name: 'Airports Authority of India', category: 'Aviation Infrastructure', image: aaiLogo },
  { id: 'airportzo', name: 'AirportZo', category: 'TravelTech', image: airportzoLogo },
  { id: 'tlcx', name: 'TLCx', category: 'Enterprise Operations', image: tlcxLogo },
  { id: 'watertec', name: 'Watertec', category: 'Manufacturing', image: watertecLogo },
  { id: 'mgm-hotels', name: 'MGM Hotels & Resorts', category: 'Hospitality', image: mgmHotelsLogo },
  { id: 'ags', name: 'AGS Health', category: 'Healthcare Tech', image: agsLogo },
  { id: 'nift', name: 'NIFT', category: 'National Institute', image: niftLogo },
  { id: 'nitttr', name: 'NITTTR', category: 'Research & Education', image: nitttrLogo },
  { id: 'centum', name: 'Centum Learning', category: 'Enterprise EdTech', image: centumLogo },
  { id: 'academian', name: 'Academian', category: 'EdTech Systems', image: academianLogo },
  { id: 'mediant-labs', name: 'Mediant Labs', category: 'Digital Engineering', image: mediantLabsLogo },
  { id: 'access-cx', name: 'Access CX', category: 'Customer Experience', image: accessCxLogo },
  { id: 'brand-midas', name: 'Brand Midas', category: 'Digital Strategy', image: brandMidasLogo },
  { id: 'holiday-seasonz', name: 'Holiday Seasonz', category: 'Travel & Hospitality', image: holidaySeasonzLogo },
  { id: 'buddy-mentor', name: 'Buddy Mentor', category: 'Career Tech', image: buddyMentorLogo },
  { id: 'diya-academy', name: 'Diya Academy', category: 'Learning Platform', image: diyaAcademyLogo },
  { id: 'gozap', name: 'GoZap', category: 'Logistics & Mobility', image: gozapLogo },
  { id: 'rebus', name: 'Rebus', category: 'Enterprise Software', image: rebusLogo },
  { id: 'yyc', name: 'YYC Accounting', category: 'Financial Advisory', image: yycLogo },
  { id: 'gold-stake', name: 'Gold Stake', category: 'FinTech & Trade', image: goldStakeLogo },
  { id: 'ognitron', name: 'Ognitron', category: 'Industrial Tech', image: ognitronLogo },
];

export const TrustSection: React.FC = () => {
  return (
    <section
      id="trust"
      className="bg-cygnusa-ether/60 pt-56 sm:pt-64 lg:pt-72 pb-16 md:pb-24 border-b border-cygnusa-border relative"
    >
      <div id="section-trust" className="scroll-mt-24" />
      <Container>
        {/* Centered Headline */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <SectionEyebrow>Trust isn&apos;t given, it&apos;s earned</SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.22]">
            Leading enterprises rely on CYGNUSA for resilient, mission-critical infrastructure.
          </h2>
        </div>

        {/* Balanced 6-Column Normalized Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5 max-w-6xl mx-auto">
          {CLIENT_LOGOS.map((brand) => (
            <div
              key={brand.id}
              title={`${brand.name} — ${brand.category}`}
              className="group bg-white rounded-xl border border-cygnusa-border h-20 px-4 flex items-center justify-center shadow-subtle hover:shadow-card hover:-translate-y-0.5 hover:border-cygnusa-sky/50 transition-all duration-200"
            >
              <img
                src={brand.image}
                alt={brand.name}
                loading="lazy"
                className="max-h-9 max-w-[115px] w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105 select-none"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
