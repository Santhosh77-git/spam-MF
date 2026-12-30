import { useEffect, useMemo, useRef, useState } from "react";
import { checkMessage } from "./services/api.js";

const HISTORY_KEY = "mf-d-sms-history";

function WebMark({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 2v60M2 32h60M10.8 10.8l42.4 42.4m0-42.4L10.8 53.2M32 2C19 15 15 19 2 32c13 13 17 17 30 30 13-13 17-17 30-30C49 19 45 15 32 2Z" />
      <path d="M32 12c-8 8-12 12-20 20 8 8 12 12 20 20 8-8 12-12 20-20-8-8-12-12-20-20Z" />
      <path d="M32 22c-4 4-6 6-10 10 4 4 6 6 10 10 4-4 6-6 10-10-4-4-6-6-10-10Z" />
    </svg>
  );
}

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? "brand--compact" : ""}`}>
      <span className="brand__mark"><WebMark /></span>
      <span className="brand__copy">
        <strong>MF_D</strong>
        {!compact && <small>SMS DEFENSE LAB</small>}
      </span>
    </div>
  );
}

function Welcome({ onEnter }) {
  return (
    <main className="portal-page">
      <WebMark className="portal-page__web" />
      <div className="portal-top"><Brand /><span className="portal-status"><i /> WEB-SLINGER SYSTEM ONLINE</span></div>
      <div className="portal-content">
        <section className="portal-copy">
          <div className="eyebrow"><span className="eyebrow__dot" /> MF_D MESSAGE DEFENSE LAB</div>
          <h1>Suit up.<br />Scan smart.<br /><span>Stay safe.</span></h1>
          <p>Check suspicious texts, see their spam probability, and keep every scan in your history.</p>
          <button className="button button--primary portal-enter" type="button" onClick={onEnter}>
            <WebMark /><span>Click to enter</span><b aria-hidden="true">↗</b>
          </button>
          <div className="portal-hint"><span className="portal-hint__line" /> YOUR FRIENDLY NEIGHBORHOOD MESSAGE CHECKER</div>
        </section>
        <div className="portal-visual" aria-hidden="true">
          <div className="portal-visual__web portal-visual__web--back"><WebMark /></div>
          <div className="portal-visual__web portal-visual__web--front"><WebMark /></div>
          <div className="portal-visual__halo" />
          <div className="portal-spider"><i /><i /><i /><i /><b /></div>
          <div className="portal-visual__tag">MF_D <span>·</span> SPAM DEFENSE</div>
        </div>
      </div>
      <footer className="portal-footer"><span>POWERED BY CURIOSITY. PROTECTED BY CAUTION.</span><span><i /> READY WHEN YOU ARE</span></footer>
    </main>
  );
}

function LoadingScreen({ message }) {
  return (
    <main className="transition-screen" role="status" aria-live="polite">
      <div className="transition-web transition-web--one"><WebMark /></div>
      <div className="transition-web transition-web--two"><WebMark /></div>
      <div className="transition-spider"><i /><i /><i /><i /><b /></div>
      <div className="transition-content">
        <div className="transition-logo"><WebMark /></div>
        <h1>MF_D</h1>
        <p>{message}</p>
        <div className="transition-progress"><span /></div>
        <small>WEB-SLINGER SYSTEM LOADING</small>
      </div>
    </main>
  );
}

function TopBar({ page, onGoHome, onGoChecker, onGoDashboard }) {
  return (
    <header className="topbar">
      <Brand />
      <div className="topbar__right">
        <div className="status-pill"><span /> PROTECTION ACTIVE</div>
        {page === "checker" ? (
          <button type="button" className="button button--dashboard nav-button" onClick={onGoDashboard}>Dashboard</button>
        ) : (
          <button type="button" className="button button--quiet nav-button" onClick={onGoChecker}>Message checker</button>
        )}
        <button type="button" className="button button--quiet signout" onClick={onGoHome}>Back to home</button>
      </div>
    </header>
  );
}

function formatProbability(probability) {
  return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(probability * 100)}%`;
}

function RiskMeter({ probability, isSpam }) {
  if (probability == null) {
    return <span className="probability-unavailable">Model confidence not provided</span>;
  }
  const percent = probability * 100;
  return (
    <div className={`risk-meter ${isSpam ? "risk-meter--high" : "risk-meter--low"}`}>
      <div className="risk-meter__track"><span style={{ width: `${percent}%` }} /></div>
      <strong>{formatProbability(probability)}</strong>
    </div>
  );
}

function MessageChecker({ onSaveResult, onGoDashboard, onGoHome }) {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function checkCurrentMessage(event) {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const prediction = await checkMessage(trimmedMessage);
      const record = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        message: trimmedMessage,
        isSpam: prediction.isSpam,
        probability: prediction.probability,
        source: prediction.source,
        checkedAt: new Date().toISOString(),
      };
      setResult(record);
      onSaveResult(record);
      setMessage("");
    } catch (checkException) {
      setError(checkException.message || "Could not check this message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard-page">
      <TopBar page="checker" onGoDashboard={onGoDashboard} onGoHome={onGoHome} />
      <main className="dashboard-content checker-content">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="eyebrow__dot" /> MESSAGE SECURITY / SCANNER</div>
            <h1>Check the signal.<br /><span>Trust your instincts.</span></h1>
            <p>Paste a text and check its spam probability before you click, reply, or share details.</p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <WebMark className="welcome-art__web" />
            <div className="welcome-art__orb">MF<span>_D</span></div>
            <div className="welcome-art__caption">YOUR WEB-SLINGER SHIELD</div>
          </div>
        </section>

        <div className="checker-layout">
          <article className="panel scan-panel">
            <div className="panel-heading">
              <div><span className="panel-kicker">01 / SCAN A MESSAGE</span><h2>Check the signal</h2></div>
              <div className="scan-icon" aria-hidden="true"><WebMark /></div>
            </div>
            <p className="panel-description">Paste the full text. The connected ML backend will classify it and return its spam probability.</p>
            <form onSubmit={checkCurrentMessage}>
              <label className="field-label" htmlFor="message">SMS MESSAGE</label>
              <textarea id="message" rows="7" maxLength="2000" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Paste a message here… e.g. “Your package is waiting. Confirm your details at…”" disabled={loading} />
              <div className="scan-actions"><span>{message.length} / 2,000 characters</span><button className="button button--primary" type="submit" disabled={loading || !message.trim()}>{loading ? <><span className="button-spinner" /> Scanning…</> : <>Scan message <span aria-hidden="true">↗</span></>}</button></div>
            </form>
            {error && <p className="form-error scan-error" role="alert">{error}</p>}
            <div className="privacy-note"><span aria-hidden="true">◈</span> Your message history is stored only in this browser.</div>
          </article>
          <aside className="checker-aside">
            {result ? (
              <section className={`latest-result latest-result--inline ${result.isSpam ? "latest-result--spam" : "latest-result--clean"}`} aria-live="polite">
                <div className="latest-result__icon">{result.isSpam ? "!" : "✓"}</div>
                <div className="latest-result__copy"><span className="panel-kicker">SCAN COMPLETE / {result.isSpam ? "CAUTION ADVISED" : "NO STRONG SPAM SIGNAL"}</span><h2>{result.isSpam ? "This message may be spam." : "No obvious spam signals found."}</h2><p>{result.message}</p></div>
                <div className="latest-result__probability"><span>SPAM PROBABILITY</span><RiskMeter probability={result.probability} isSpam={result.isSpam} /></div>
              </section>
            ) : (
              <div className="checker-tip">
                <div className="checker-tip__web"><WebMark /></div>
                <span className="panel-kicker">A QUICK REMINDER</span>
                <h2>Pause before you tap.</h2>
                <p>Unexpected links, urgent threats, and requests for passwords can be warning signs. A clean result is never a guarantee.</p>
              </div>
            )}
            <div className="disclaimer"><span aria-hidden="true">✳</span> Risk scores are estimates, not guarantees. Never share passwords or payment details with an unexpected sender.</div>
          </aside>
        </div>
      </main>
      <footer className="dashboard-footer"><Brand compact /><span>Stay sharp out there. <b>✳</b></span><span>MF_D · MESSAGE DEFENSE LAB</span></footer>
    </div>
  );
}

function Dashboard({ history, historyError, onClearHistory, onGoChecker, onGoHome }) {
  const [filter, setFilter] = useState("all");
  const visibleHistory = useMemo(
    () => history.filter((record) => filter === "all" || (filter === "spam" ? record.isSpam : !record.isSpam)),
    [filter, history],
  );
  const spamCount = history.filter((record) => record.isSpam).length;
  const cleanCount = history.length - spamCount;

  return (
    <div className="dashboard-page">
      <TopBar page="dashboard" onGoChecker={onGoChecker} onGoHome={onGoHome} />
      <main className="dashboard-content">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="eyebrow__dot" /> MESSAGE SECURITY / DASHBOARD</div>
            <h1>Your scan history.<br /><span>All in one place.</span></h1>
            <p>Review every checked message, its classification, and spam probability.</p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <WebMark className="welcome-art__web" />
            <div className="welcome-art__orb">MF<span>_D</span></div>
            <div className="welcome-art__caption">TRUST, BUT VERIFY.</div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Message scan statistics">
          <article className="stat-card stat-card--total"><span className="stat-card__label">MESSAGES CHECKED</span><strong>{history.length.toString().padStart(2, "0")}</strong><span className="stat-card__foot">Saved in this browser</span></article>
          <article className="stat-card stat-card--spam"><span className="stat-card__label">SPAM FLAGGED</span><strong>{spamCount.toString().padStart(2, "0")}</strong><span className="stat-card__foot"><i /> Potentially risky</span></article>
          <article className="stat-card stat-card--clean"><span className="stat-card__label">LOOKS CLEAN</span><strong>{cleanCount.toString().padStart(2, "0")}</strong><span className="stat-card__foot"><i /> No spam signal found</span></article>
        </section>

        <section className="panel history-panel">
          <div className="history-heading">
            <div><span className="panel-kicker">01 / STORED SCANS</span><h2>Message history <span className="history-count">{history.length}</span></h2></div>
            <button type="button" className="text-button" onClick={onClearHistory} disabled={!history.length}>Clear all</button>
          </div>
          <div className="history-filters" aria-label="Filter scan history">
            {[["all", "All"], ["spam", "Flagged"], ["clean", "Not spam"]].map(([value, label]) => (
              <button key={value} type="button" className={filter === value ? "filter-chip filter-chip--active" : "filter-chip"} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>
            ))}
          </div>
          {historyError && <p className="storage-warning" role="status">{historyError}</p>}
          <div className="history-table-wrap">
            <table className="history-table">
              <thead>
                <tr><th scope="col">S.NO</th><th scope="col">MESSAGE CHECKED</th><th scope="col">SPAM OR NOT</th><th scope="col">SPAM PROBABILITY</th></tr>
              </thead>
              <tbody>
                {visibleHistory.length ? visibleHistory.map((record, index) => (
                  <tr key={record.id}>
                    <td className="history-table__number">{String(index + 1).padStart(2, "0")}</td>
                    <td className="history-table__message">
                      <span>{record.message}</span>
                      <small>{new Date(record.checkedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</small>
                    </td>
                    <td><span className={record.isSpam ? "result-label result-label--spam" : "result-label result-label--clean"}>{record.isSpam ? "SPAM" : "NOT SPAM"}</span></td>
                    <td className="history-table__probability">{record.probability == null ? "Not provided" : formatProbability(record.probability)}</td>
                  </tr>
                )) : (
                  <tr><td className="history-table__empty" colSpan="4">{history.length ? "No scans match this filter." : "No scans yet. Check a message to add it to your history."}</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="history-footnote">LOCAL HISTORY <span>·</span> STORED IN THIS BROWSER</p>
        </section>
      </main>
      <footer className="dashboard-footer"><Brand compact /><span>Stay sharp out there. <b>✳</b></span><span>MF_D · MESSAGE DEFENSE LAB</span></footer>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("welcome");
  const [loadingMessage, setLoadingMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [historyError, setHistoryError] = useState("");
  const transitionTimer = useRef(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(HISTORY_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      const validHistory = Array.isArray(parsed)
        ? parsed.filter((record) =>
            record &&
            typeof record.id === "string" &&
            typeof record.message === "string" &&
            typeof record.isSpam === "boolean" &&
            typeof record.probability === "number" &&
            Number.isFinite(record.probability) &&
            record.probability >= 0 &&
            record.probability <= 1 &&
            record.source !== "heuristic" &&
            typeof record.checkedAt === "string",
          )
        : [];
      setHistory(validHistory);
    } catch (storageException) {
      setHistoryError("History storage is unavailable in this browser.");
    }
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, []);

  function navigateWithLoading(nextPage, message) {
    if (transitionTimer.current) return;
    setLoadingMessage(message);
    setPage("loading");
    transitionTimer.current = window.setTimeout(() => {
      setPage(nextPage);
      transitionTimer.current = null;
    }, 1500);
  }

  function saveResult(record) {
    const nextHistory = [record, ...history];
    setHistory(nextHistory);
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      setHistoryError("");
    } catch (storageException) {
      setHistoryError("This result is shown, but could not be saved to browser history.");
    }
  }

  function clearHistory() {
    setHistory([]);
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify([]));
      setHistoryError("");
    } catch (storageException) {
      setHistoryError("Could not clear the saved browser history.");
    }
  }

  if (page === "loading") return <LoadingScreen message={loadingMessage} />;
  if (page === "welcome") {
    return <Welcome onEnter={() => navigateWithLoading("checker", "Swinging into action…")} />;
  }
  if (page === "checker") {
    return (
      <MessageChecker
        onSaveResult={saveResult}
        onGoDashboard={() => navigateWithLoading("dashboard", "Opening your dashboard…")}
        onGoHome={() => setPage("welcome")}
      />
    );
  }
  return (
    <Dashboard
      history={history}
      historyError={historyError}
      onClearHistory={clearHistory}
      onGoChecker={() => navigateWithLoading("checker", "Heading back to the scanner…")}
      onGoHome={() => setPage("welcome")}
    />
  );
}
