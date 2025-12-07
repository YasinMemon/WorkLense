"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [report, setReport] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const generateReport = async () => {
    if (!text.trim()) {
      setError("Please write something before generating a report.");
      return;
    }
    
    setIsLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/generateReport", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Failed to generate report");
      
      const data = await res.json();
      setReport(data.result);
    } catch (err) {
      setError("Failed to generate report. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-full text-sm font-semibold text-purple-700 dark:text-purple-300">✨ Worklense</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-3 bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 text-transparent">Smart Report in Seconds</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Stop wasting time on status updates. Tell us what you did, and we'll make you look like a rockstar in your report. No cap. 🧠</p>
        </div>

        {/* Input Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 mb-6 border border-slate-200 dark:border-slate-700 backdrop-blur-sm bg-opacity-95">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wide">📝 What's the tea? Drop your work deets</label>
          <textarea
            className="w-full p-4 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none transition-all dark:bg-slate-800 dark:text-white font-medium"
            placeholder="Like, worked on the dashboard, fixed that annoying bug, attended standup, grabbed coffee... anything goes 😎"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            disabled={isLoading}
          />
          <div className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {text.length} characters
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-lg mb-4">
            <p className="text-red-700 dark:text-red-400 font-medium">{error}</p>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={generateReport}
          disabled={isLoading}
          className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:scale-100 mb-6 text-lg"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Cooking up your report...
            </span>
          ) : (
            "✨ Generate My Report"
          )}
        </button>

        {/* Report Section */}
        {report && (
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl shadow-xl p-8 border border-purple-200 dark:border-purple-800 animate-slideUp">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-3xl">🎉</div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Report Ready!</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">You're about to look so professional</p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-6 border border-slate-200 dark:border-slate-700">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">{report}</p>
            </div>
            <div className="flex gap-3 flex-col sm:flex-row">
            <button
              onClick={() => {
                navigator.clipboard.writeText(report);
                alert("📋 Copied! Paste it anywhere");
              }}
              className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all hover:shadow-lg inline-flex items-center justify-center gap-2"
            >
              📋 Copy & Paste
            </button>
            <button
              onClick={() => {
                const element = document.createElement('a');
                element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(report));
                element.setAttribute('download', 'worklense-report.txt');
                element.style.display = 'none';
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              className="flex-1 sm:flex-none bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all hover:shadow-lg inline-flex items-center justify-center gap-2"
            >
              ⬇️ Download
            </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
