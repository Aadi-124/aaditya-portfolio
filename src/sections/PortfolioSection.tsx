// Renders every visible section in the order set by `order` in portfolio.json.
import type { ComponentType } from 'react';
import { visibleSections } from '../data/data';
import type { SectionId } from '../data/types';
import { About } from './About';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Experience } from './Experience';
import { Achievements, Certifications, Education, Leadership } from './EducationLeadership';
import { Contact } from './Contact';

const components: Record<SectionId, ComponentType> = {
  about: About, projects: Projects, skills: Skills, experience: Experience, education: Education,
  achievements: Achievements, certifications: Certifications, leadership: Leadership, contact: Contact,
};

export function PortfolioSections() {
  return (
    <>
      {visibleSections.map((id) => {
        const Cmp = components[id];
        return <Cmp key={id} />;
      })}
    </>
  );
}
