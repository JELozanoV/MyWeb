import { useContent } from '../src/hooks/useContent';
import ContactForm from './ContactForm';
import ContactLinkCard from './ContactLinkCard';
import SectionHeading from './ui/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';
import { FiMail, FiLinkedin, FiGithub, FiDownload } from 'react-icons/fi';

export default function Contact() {
  const { personal, ui } = useContent();

  return (
    <section id="contact" className="dark section-padding cut-top">

      <div className="relative mx-auto max-w-6xl container-padding">
        <SectionHeading title={ui.sections.contact} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <RevealGroup className="space-y-3" stagger={0.1}>
            <RevealItem>
              <p className="mb-4 whitespace-pre-line text-base md:text-lg">{ui.contact.description}</p>
            </RevealItem>
            <RevealItem>
              <ContactLinkCard
                icon={<FiMail size={22} />}
                title={ui.contact.email}
                subtitle={personal.email}
                href={`mailto:${personal.email}`}
              />
            </RevealItem>
            <RevealItem>
              <ContactLinkCard
                icon={<FiLinkedin size={22} />}
                title={ui.contact.linkedin}
                subtitle={ui.contact.viewProfile}
                href={personal.linkedin}
                target="_blank"
              />
            </RevealItem>
            <RevealItem>
              <ContactLinkCard
                icon={<FiGithub size={22} />}
                title={ui.contact.github}
                subtitle={ui.contact.viewRepos}
                href={personal.github}
                target="_blank"
              />
            </RevealItem>
            <RevealItem>
              <ContactLinkCard
                icon={<FiDownload size={22} />}
                title={ui.contact.cv}
                subtitle={ui.contact.downloadCv}
                href={personal.cvUrl}
                download
              />
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.1}>
            <div className="card">
              <h3 className="mb-6 text-3xl uppercase">{ui.contact.getInTouch}</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
