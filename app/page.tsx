"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completion, setCompletion] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setCompletion(null);
  

    try {
      const response = await fetch("/api/completion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (data.success) {
        setCompletion(data.text);
      } else {
        setError("Failed to get completion.");
      }
    } catch (err) {
      console.log(err);
      
      setError("An error occurred while fetching the completion.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {
        loading && <div className="mb-4">Generating response...</div>
      }
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {completion && <div className="whitespace-pre-wrap">{completion}</div>}     

      <form onSubmit={handleSubmit} className="fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shadow-lg mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-700 rounded shadow-xl"
            placeholder="How can I help you?"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </form>
    </div>

  );
}
