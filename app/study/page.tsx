"use client";

import { useState } from "react";
import styles from "./study.module.css";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function StudyTool() {
    const [activeTab, setActiveTab] = useState<"chat" | "summary">("chat");
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [context, setContext] = useState("");
    const [pdfUploaded, setPdfUploaded] = useState(false);
    const [videosProcessed, setVideosProcessed] = useState(0);
    const [videoSummary, setVideoSummary] = useState("");
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    // Upload PDF
    async function handlePDFUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        setStatusMessage("Uploading PDF...");
        const formData = new FormData();
        formData.append("pdf", file);

        try {
            const res = await fetch("/api/upload-pdf", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (res.ok && data.text) {
                setContext((prev) => prev + "\n\n=== PDF CONTENT ===\n" + data.text);
                setPdfUploaded(true);
                setStatusMessage(`✅ PDF uploaded! ${data.pages} pages processed.`);
                alert(`PDF uploaded successfully! ${data.pages} pages processed.`);
            } else {
                const errorMsg = data.error || data.details || "Unknown error";
                setStatusMessage(`❌ Failed: ${errorMsg}`);
                alert(`Failed to upload PDF: ${errorMsg}`);
            }
        } catch (error) {
            setStatusMessage("❌ Network error");
            alert("Failed to upload PDF: Network error");
            console.error("PDF upload error:", error);
        }
        setLoading(false);
    }

    // Process YouTube videos
    async function processYouTubeVideo(url: string, index: number) {
        try {
            setStatusMessage(`Processing video ${index + 1}/2...`);

            const res = await fetch("/api/youtube-transcript", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ videoUrl: url }),
            });

            const data = await res.json();

            if (res.ok && data.fullText) {
                setContext((prev) => prev + `\n\n=== VIDEO ${index + 1} TRANSCRIPT ===\n` + data.fullText);
                setVideosProcessed((prev) => prev + 1);
                setStatusMessage(`✅ Video ${index + 1}/2 processed`);

                // Generate summary for the first video
                if (index === 0) {
                    await generateVideoSummary(data.fullText, url);
                }

                return true;
            } else {
                console.error(`Video ${index + 1} error:`, data);
                setStatusMessage(`❌ Video ${index + 1} failed: ${data.error || 'Unknown error'}`);
                return false;
            }
        } catch (error) {
            console.error(`Failed to process video ${index + 1}:`, error);
            setStatusMessage(`❌ Video ${index + 1} network error`);
            return false;
        }
    }

    // Generate video summary
    async function generateVideoSummary(transcript: string, title: string) {
        try {
            setStatusMessage("Generating summary...");

            const res = await fetch("/api/generate-summary", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ videoTranscript: transcript, videoTitle: title }),
            });

            const data = await res.json();

            if (res.ok && data.summary) {
                setVideoSummary(data.summary);
                setStatusMessage("✅ Summary generated!");
            } else {
                console.error("Summary generation error:", data);
                setStatusMessage("❌ Summary generation failed");
            }
        } catch (error) {
            console.error("Failed to generate summary:", error);
            setStatusMessage("❌ Summary network error");
        }
    }

    // Load default sources
    async function loadDefaultSources() {
        if (loading) return;

        setLoading(true);
        setVideosProcessed(0);
        setStatusMessage("Loading YouTube videos...");

        const videos = [
            "https://youtu.be/Ec19ljjvlCI",
            "https://www.youtube.com/watch?v=Z_S0VA4jKes",
        ];

        for (let i = 0; i < videos.length; i++) {
            await processYouTubeVideo(videos[i], i);
            // Small delay between videos
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        setLoading(false);
        setStatusMessage(`✅ Completed! ${videosProcessed + videos.length} videos processed`);
    }

    // Send message
    async function sendMessage() {
        if (!input.trim()) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: input, context }),
            });

            const data = await res.json();
            const assistantMessage: Message = {
                role: "assistant",
                content: data.answer || data.error || "Sorry, I couldn't process that.",
            };
            setMessages((prev) => [...prev, assistantMessage]);

            // Text-to-speech if enabled
            if (isAudioEnabled && data.answer) {
                speakText(data.answer);
            }
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Error: Failed to get response. Please try again." },
            ]);
        }
        setLoading(false);
    }

    // Text-to-speech function
    function speakText(text: string) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Cancel any ongoing speech
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1;
            window.speechSynthesis.speak(utterance);
        }
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>📚 Economics Study Tool</h1>
                <p>Interactive learning inspired by NotebookLM</p>
            </header>

            {/* Source Upload Section */}
            <div className={styles.sourceSection}>
                <h2>📁 Study Materials</h2>
                <div className={styles.uploadButtons}>
                    <label className={styles.uploadBtn}>
                        <input type="file" accept=".pdf" onChange={handlePDFUpload} disabled={loading} />
                        📄 Upload PDF {pdfUploaded && "✓"}
                    </label>
                    <button
                        onClick={loadDefaultSources}
                        className={styles.loadBtn}
                        disabled={loading}
                    >
                        🎥 Load YouTube Videos ({videosProcessed}/2)
                    </button>
                    <button
                        onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                        className={styles.audioBtn}
                    >
                        {isAudioEnabled ? "🔊 Audio ON" : "🔇 Audio OFF"}
                    </button>
                </div>
                {statusMessage && (
                    <div className={styles.statusMessage}>
                        {statusMessage}
                    </div>
                )}
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={activeTab === "chat" ? styles.activeTab : ""}
                    onClick={() => setActiveTab("chat")}
                >
                    💬 Interactive Chat
                </button>
                <button
                    className={activeTab === "summary" ? styles.activeTab : ""}
                    onClick={() => setActiveTab("summary")}
                >
                    📊 Video Summary
                </button>
            </div>

            {/* Chat Tab */}
            {activeTab === "chat" && (
                <div className={styles.chatContainer}>
                    <div className={styles.messages}>
                        {messages.length === 0 && (
                            <div className={styles.emptyState}>
                                <h3>👋 Welcome to your Economics Study Assistant!</h3>
                                <p>Upload your study materials and ask me anything about economics.</p>
                                <div className={styles.suggestions}>
                                    <button onClick={() => setInput("What is supply and demand?")}>
                                        What is supply and demand?
                                    </button>
                                    <button onClick={() => setInput("Explain market equilibrium")}>
                                        Explain market equilibrium
                                    </button>
                                    <button onClick={() => setInput("What are the key concepts in this chapter?")}>
                                        Key concepts in this chapter?
                                    </button>
                                </div>
                            </div>
                        )}
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={
                                    msg.role === "user" ? styles.userMessage : styles.assistantMessage
                                }
                            >
                                <div className={styles.messageContent}>{msg.content}</div>
                            </div>
                        ))}
                        {loading && (
                            <div className={styles.assistantMessage}>
                                <div className={styles.messageContent}>Thinking...</div>
                            </div>
                        )}
                    </div>

                    <div className={styles.inputContainer}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && !loading && sendMessage()}
                            placeholder="Ask a question about economics..."
                            disabled={loading}
                        />
                        <button onClick={sendMessage} disabled={loading || !input.trim()}>
                            Send
                        </button>
                    </div>
                </div>
            )}

            {/* Summary Tab */}
            {activeTab === "summary" && (
                <div className={styles.summaryContainer}>
                    {videoSummary ? (
                        <div className={styles.summary}>
                            <h2>🎬 Video Summary & Study Guide</h2>
                            <div className={styles.summaryContent}>
                                {videoSummary.split('\n').map((line, idx) => (
                                    <p key={idx}>{line}</p>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <h3>No summary available yet</h3>
                            <p>Click "Load YouTube Videos" to generate a comprehensive study summary</p>
                            <button onClick={loadDefaultSources} className={styles.loadBtn} disabled={loading}>
                                🎥 Load Videos Now
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
