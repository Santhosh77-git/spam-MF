export default function SMSInput({ value, onChange, onClear, onSubmit, loading }) {
  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <label htmlFor="sms">Message to check</label>
      <textarea
        id="sms"
        rows="7"
        placeholder="Enter your SMS message here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
      />
      <div className="actions">
        <span className="count">{value.length} characters</span>
        <button type="button" className="btn ghost" onClick={onClear} disabled={loading || !value}>Clear</button>
        <button type="submit" className="btn primary" disabled={loading || !value.trim()}>
          {loading ? <><span className="spinner" /> Checking…</> : "Check Message"}
        </button>
      </div>
    </form>
  );
}
