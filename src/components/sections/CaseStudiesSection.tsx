import React from 'react';
import { Container } from '@/components/layout/Container';
import { CASE_STUDIES } from '@/data/caseStudies';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { EditorialCaseCard } from '@/components/common/EditorialCaseCard';
import { Button } from '@/components/common/Button';

const CASE_STUDY_IMAGES: Record<string, string> = {
  'cs-1':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  'cs-2':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  'cs-3':
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
  'cs-4':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
};

export const CaseStudiesSection: React.FC = () => {
  const featuredCases = CASE_STUDIES.filter((cs) => cs.featured).slice(0, 3);

  return (
    <section
      id="case-studies"
      className="bg-cygnusa-ether/70 py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24 relative"
    >
      <div id="section-case-studies" className="scroll-mt-24" />
      <Container>
        {/* Top Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Proven Project Impact
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
              Case Studies &amp; Delivery Highlights
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              Representative enterprise software deployments, cloud transformations, and mission-critical operations delivered across global industries.
            </p>
          </div>

          <Button
            href="/contact"
            variant="outline"
            size="md"
            withArrow
            className="rounded-[5px] bg-white border-cygnusa-border text-cygnusa-void hover:border-cygnusa-cosmic hover:text-cygnusa-cosmic shrink-0"
          >
            Discuss Your Project
          </Button>
        </div>

        {/* 3-Column Overlapping Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredCases.map((cs) => (
            <EditorialCaseCard
              key={cs.id}
              cs={cs}
              imageUrl={
                CASE_STUDY_IMAGES[cs.id] ||
                cs.imageUrl ||
                CASE_STUDY_IMAGES['cs-1']
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CaseStudiesSection;
