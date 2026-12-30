import { useState } from "react";
import Header from "./components/Header.jsx";
import SMSInput from "./components/SMSInput.jsx";
import ResultCard from "./components/ResultCard.jsx";
import Footer from "./components/Footer.jsx";
import { checkMessage } from "./services/api.js";

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null); // { isSpam, message }
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (value) => {
    setText(value);
    setResult(null);
    setError("");
  };

  const handleCheck = async () => {
    const message = text.trim();
    if (loading) return;
    if (!message) return setError("Enter a message before checking.");
    setLoading(true);
    setResult(null);
    setError("");
    try {
      setResult({ isSpam: await checkMessage(message), message });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <section className="intro">
          <h1>SMS Spam Detection</h1>
          <p>Paste a text message and a machine learning model will tell you whether it is spam or safe.</p>
          <ol className="steps">
            <li>Paste or type the SMS</li>
            <li>The model analyses the text</li>
            <li>Read the verdict</li>
          </ol>
        </section>
        <div className="workspace">
          <SMSInput value={text} onChange={handleChange} onClear={() => handleChange("")} onSubmit={handleCheck} loading={loading} />
          <ResultCard result={result} error={error} loading={loading} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
