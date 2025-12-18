"use client";

import { useState } from "react";

export default function ChatPage() {
  // Store question typed by user
  const [question, setQuestion] = useState("");

  // Store answer from Gemini
  const [answer, setAnswer] = useState("");

  // This runs when button is clicked
async function askQuestion() {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();

    if (data.error) {
      setAnswer("Error: " + data.error);
    } else {
      setAnswer(data.answer);
    }
  } catch (err) {
    setAnswer("Something went wrong. Check the console.");
  }
}

  return (
    <div style={{ padding: 20 }}>
      <h1>Study Chat</h1>

      <textarea
        rows={4}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question..."
        style={{ width: "100%" }}
      />

      <br />
      <button onClick={askQuestion}>Ask</button>

      <p>{answer}</p>
    </div>
  );
}
