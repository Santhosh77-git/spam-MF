import { Info, BrainCircuit, ShieldAlert, GraduationCap, MessageSquareWarning } from 'lucide-react';
import './About.css';

const ABOUT_CARDS = [
  {
    icon: MessageSquareWarning,
    title: 'SMS Spam Detection',
    description:
      'Spam SMS messages include unsolicited promotions, phishing links, and fraudulent alerts. Automated detection helps filter risky texts before users act on them.',
  },
  {
    icon: BrainCircuit,
    title: 'Machine Learning Classification',
    description:
      'The backend ML model analyzes message text patterns and vocabulary learned from labeled datasets to classify each incoming SMS as spam or legitimate.',
  },
  {
    icon: ShieldAlert,
    title: 'Why Security Matters',
    description:
      'Identifying suspicious messages early protects users from financial scams, credential theft, and privacy risks in everyday mobile communication.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Project Purpose',
    description:
      'Developed as a college Machine Learning project, this application separates the React frontend interface from the backend ML API for clean modular collaboration.',
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Info size={14} aria-hidden="true" />
            <span>Project Overview</span>
          </span>
          <h2 className="section-title">About This Project</h2>
          <p className="section-subtitle">
            An academic web application demonstrating how Machine Learning can classify text
            messages and help protect users against SMS spam.
          </p>
        </div>

        <div className="about-grid">
          {ABOUT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="about-card">
                <div className="about-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <div className="about-card__body">
                  <h3 className="about-card__title">{card.title}</h3>
                  <p className="about-card__description">{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
