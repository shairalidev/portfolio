import { Icon } from '@iconify/react';
import Seo from '../components/ui/Seo';
import PageHeader from '../components/ui/PageHeader';
import ContactForm from '../components/forms/ContactForm';
import { SITE_URL, absoluteUrl, profile, whatsappUrl } from '../lib/content';

const Contact = () => (
  <>
    <Seo
      title="Hire Shair Ali – Contact"
      description="Hire Shair Ali, full-stack and AI developer. Send a message or chat on WhatsApp about your web app, SaaS, AI chatbot, automation or deployment."
      path="/contact"
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: absoluteUrl('/contact'),
          name: `Contact ${profile.name}`,
          mainEntity: { '@id': `${SITE_URL}/#person` },
        },
      ]}
    />

    <PageHeader
      eyebrow="Contact"
      title="Let's build something great"
      text="Tell me about your project. I reply within one business day, usually much sooner."
    />

    <section className="section section--flush-top">
      <div className="container contact-layout">
        <div className="contact-card contact-card--form">
          <h2>Send a message</h2>
          <ContactForm />
        </div>

        <div className="contact-side">
          <div>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="contact-card contact-card--whatsapp">
              <Icon icon="ic:baseline-whatsapp" aria-hidden="true" />
              <span>
                <strong>Chat on WhatsApp</strong>
                <small>Fastest reply, usually within the hour</small>
              </span>
              <Icon icon="solar:arrow-right-up-linear" className="contact-card__arrow" aria-hidden="true" />
            </a>
          </div>
          <div>
            <a href={`mailto:${profile.email}`} className="contact-card contact-card--link">
              <Icon icon="solar:letter-bold-duotone" aria-hidden="true" />
              <span>
                <strong>Email</strong>
                <small>{profile.email}</small>
              </span>
              <Icon icon="solar:arrow-right-up-linear" className="contact-card__arrow" aria-hidden="true" />
            </a>
          </div>
          <div className="contact-card">
            <h3>Elsewhere</h3>
            <ul className="contact-socials">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <Icon icon={s.icon} aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-card contact-card--note">
            <p>Remote, working with clients in the USA and Europe, with several overlapping hours every day.</p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Contact;
