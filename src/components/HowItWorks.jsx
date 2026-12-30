import { MessageSquarePlus, Cpu, ShieldCheck, Layers } from 'lucide-react';
import './HowItWorks.css';

const STEPS = [
  {
    number: '01',
    title: 'Enter Your SMS Message',
    description: 'Enter your SMS message into the detection dashboard and submit it for analysis.',
    icon: MessageSquarePlus,
  },
  {
    number: '02',
    title: 'ML Model Processing',
    description: 'The backend processes the message using the ML model to evaluate spam patterns.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Instant Classification',
    description: 'The application displays the classification result clearly as SPAM or NOT SPAM.',
    icon: ShieldCheck,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Simple Workflow</span>
          </span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            A streamlined three-step pipeline connecting the web interface with the Machine Learning
            backend.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="step-card">
                <div className="step-card__top">
                  <div className="step-card__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <span className="step-card__number">Step {step.number}</span>
                </div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__description">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
