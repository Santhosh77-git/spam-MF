export default function ResultCard({ result, error, loading }) {
  let content;
  if (loading) {
    content = <div className="card state"><span className="spinner dark" /> Analysing your message…</div>;
  } else if (error) {
    content = <div className="card state error">{error}</div>;
  } else if (!result) {
    content = <div className="card state empty">Your result will appear here.</div>;
  } else {
    const { isSpam, message } = result;
    content = (
      <div className={`card verdict ${isSpam ? "spam" : "safe"}`}>
        <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {isSpam
            ? <path d="M12 3 2 21h20L12 3zM12 10v5M12 18h.01" />
            : <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM7 12.5l3.5 3.5L17 9" />}
        </svg>
        <div>
          <h2>{isSpam ? "SPAM MESSAGE DETECTED" : "NOT SPAM"}</h2>
          <p>{isSpam
            ? "Do not click links, reply or share personal details."
            : "The model found this message legitimate. Still be careful with unexpected links."}</p>
          <blockquote>{message}</blockquote>
        </div>
      </div>
    );
  }
  return <div aria-live="polite">{content}</div>;
}
