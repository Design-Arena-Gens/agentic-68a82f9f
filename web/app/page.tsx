import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';

export default function Page() {
  return (
    <>
      <Hero />
      <Section id="about" title="About" kicker="Craft & Quality">
        <About />
      </Section>
      <Section id="experience" title="Experience" kicker="Impact & Ownership">
        <Experience />
      </Section>
      <Section id="projects" title="Projects" kicker="Selected Work">
        <Projects />
      </Section>
      <Section id="skills" title="Skills" kicker="Toolkit">
        <Skills />
      </Section>
      <Section id="contact" title="Contact" kicker="Say hello">
        <Contact />
      </Section>
    </>
  );
}
