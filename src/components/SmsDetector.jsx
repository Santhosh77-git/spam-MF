import { useState, useRef } from 'react';
import { MessageSquareText, Sparkles, Trash2, AlertCircle, Loader2, Plug } from 'lucide-react';
import { analyzeSms, isApiConfigured } from '../services/api';
import ResultCard from './ResultCard';
import './SmsDetector.css';

const MAX_CHARS = 1000;

export default function SmsDetector() {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [analyzedMessage, setAnalyzedMessage] = useState('');
  const textareaRef = useRef(null);

  const apiReady = isApiConfigured();
  const charCount = message.length;

  const handleChange = (e) => {
    setMessage(e.target.value);
    if (error) setError('');
  };

  const handleClear = () => {
    setMessage('');
    setError('');
    setResult(null);
    setAnalyzedMessage('');
    textareaRef.current?.focus();
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    const trimmed = message.trim();

    if (!trimmed) {
      setError('Please enter or paste an SMS message to analyze.');
      setResult(null);
      textareaRef.current?.focus();
      return;
    }

    setError('');
    setResult(null);
    setIsLoading(true);

    try {
      const response = await analyzeSms(trimmed);
      setAnalyzedMessage(trimmed);
      setResult(response);
    } catch (err) {
      setError(
        err?.message || 'Unable to analyze the message right now. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="detect" className="section detector-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MessageSquareText size={14} aria-hidden="true" />
            <span>SMS Detection Dashboard</span>
          </span>
          <h2 className="section-title">Check Your SMS</h2>
          <p className="section-subtitle">
            Paste any suspicious or incoming text message below to send it to the Machine Learning
            backend for classification.
          </p>
        </div>

        <div className="detector-card">
          <div className="detector-card__top">
            <div className="detector-card__label-group">
              <label htmlFor="sms-input" className="detector-card__label">
                SMS Message Content
              </label>
              <span
                className={`detector-status ${apiReady ? 'detector-status--ready' : 'detector-status--pending'}`}
                title={
                  apiReady
                    ? 'Backend API URL is configured in src/services/api.js'
                    : 'Set API_URL in src/services/api.js to connect your backend'
                }
              >
                <Plug size={13} aria-hidden="true" />
                <span>{apiReady ? 'API Connected' : 'API URL Pending'}</span>
              </span>
            </div>
          </div>

          <form onSubmit={handleAnalyze} noValidate>
            <div className="detector-textarea-wrap">
              <textarea
                ref={textareaRef}
                id="sms-input"
                className={`detector-textarea ${error ? 'detector-textarea--error' : ''}`}
                value={message}
                onChange={handleChange}
                placeholder="Paste or type your SMS message here..."
                rows={5}
                maxLength={MAX_CHARS}
                disabled={isLoading}
                aria-invalid={Boolean(error)}
                aria-describedby="sms-meta sms-error"
              />
            </div>

            <div id="sms-meta" className="detector-meta">
              <span className="detector-counter" aria-live="polite">
                {charCount} / {MAX_CHARS} characters
              </span>
              <span className="detector-hint">
                Press Analyze Message to classify via the backend ML model
              </span>
            </div>

            {error && (
              <div id="sms-error" className="detector-error" role="alert">
                <AlertCircle size={18} className="detector-error__icon" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="detector-actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleClear}
                disabled={isLoading || (!message && !result && !error)}
              >
                <Trash2 size={17} aria-hidden="true" />
                <span>Clear</span>
              </button>

              <button type="submit" className="btn btn--primary" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="btn__spinner" aria-hidden="true" />
                    <span>Analyzing Message...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} aria-hidden="true" />
                    <span>Analyze Message</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {isLoading && (
            <div className="detector-loading" role="status" aria-live="polite">
              <div className="detector-loading__bar" aria-hidden="true">
                <div className="detector-loading__bar-fill" />
              </div>
              <p className="detector-loading__text">
                Waiting for the backend Machine Learning model to classify your SMS...
              </p>
            </div>
          )}

          {!isLoading && result && (
            <ResultCard
              result={result}
              analyzedMessage={analyzedMessage}
              onReset={handleClear}
            />
          )}
        </div>
      </div>
    </section>
  );
}
