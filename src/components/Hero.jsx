import { ArrowDown, Sparkles, ShieldCheck, Lock } from 'lucide-react';
import SecurityIllustration from './SecurityIllustration';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg-orb hero__bg-orb--blue" aria-hidden="true" />
      <div className="hero__bg-orb hero__bg-orb--purple" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>ML-Powered SMS Security</span>
          </div>

          <h1 className="hero__title">
            Detect <span className="gradient-text">Spam Messages</span> Instantly
          </h1>

          <p className="hero__subtitle">
            An intelligent SMS classification system powered by Machine Learning.
          </p>

          <div className="hero__actions">
            <a href="#detect" className="hero__cta">
              <span>Analyze an SMS</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a href="#how-it-works" className="hero__secondary-link">
              How It Works
            </a>
          </div>

          <div className="hero__trust">
            <span className="hero__trust-item">
              <ShieldCheck size={16} aria-hidden="true" />
              Real backend ML classification
            </span>
            <span className="hero__trust-item">
              <Lock size={16} aria-hidden="true" />
              No mock or random results
            </span>
          </div>
        </div>

        <SecurityIllustration />
      </div>
    </section>
  );
}
