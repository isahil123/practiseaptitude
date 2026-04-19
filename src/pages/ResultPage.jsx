import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import ScoreCard from "../components/UI/ScoreCard.jsx";
import Badge from "../components/UI/Badge.jsx";
import { Mail, CheckCircle, Loader2 } from "lucide-react";
import styles from "./ResultPage.module.css";

export default function ResultPage() {
  const { state: navState } = useLocation();
  const { state: appState } = useApp();
  const navigate = useNavigate();

  const [emailStatus, setEmailStatus] = useState("idle"); // idle, sending, sent

  if (!navState)
    return (
      <div>
        <p>No result data.</p>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );

  const { answers, questions, company, category } = navState;
  const correct = answers.filter((a) => a.correct).length;
  const accuracy = Math.round((correct / questions.length) * 100);
  const avgTime = Math.round(
    answers.reduce((s, a) => s + (a.timeTaken ?? 0), 0) / answers.length,
  );

  const handleSendEmail = () => {
    setEmailStatus("sending");
    // Simulation of a network request to an Email API
    setTimeout(() => {
      setEmailStatus("sent");
      // NOTE: To actually send real emails, you would integrate EmailJS here:
      // emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
      //   to_name: appState.user.name,
      //   to_email: appState.user.email,
      //   score: `${correct}/${questions.length}`,
      //   company: company.name
      // });
    }, 2000);
  };

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Session Complete!</h1>
      <p className={styles.sub}>
        {company?.name} — <Badge label={category} />
      </p>

      <div className={styles.cards}>
        <ScoreCard
          label="Score"
          value={`${correct}/${questions.length}`}
          accent
        />
        <ScoreCard label="Accuracy" value={`${accuracy}%`} />
        <ScoreCard label="Avg Time" value={`${avgTime}s`} sub="per question" />
      </div>

      {/* --- NEW EMAIL SECTION --- */}
      <div className={styles.emailBox}>
        <div>
          <h3 className={styles.emailTitle}>Send Performance Report</h3>
          <p className={styles.emailSub}>
            Email this detailed matrix to{" "}
            <strong>{appState.user?.email}</strong>
          </p>
        </div>
        <button
          className={`${styles.emailBtn} ${emailStatus !== "idle" ? styles.emailBtnDisabled : ""}`}
          onClick={handleSendEmail}
          disabled={emailStatus !== "idle"}
        >
          {emailStatus === "idle" && (
            <>
              <Mail size={18} /> Send Email
            </>
          )}
          {emailStatus === "sending" && (
            <>
              <Loader2 size={18} className={styles.spin} /> Sending...
            </>
          )}
          {emailStatus === "sent" && (
            <>
              <CheckCircle size={18} /> Sent Successfully
            </>
          )}
        </button>
      </div>
      {/* ------------------------- */}

      <h2 className={styles.reviewTitle}>Answer Review</h2>
      <div className={styles.reviewList}>
        {questions.map((q, i) => {
          const a = answers[i];
          const isCorrect = a?.correct;
          return (
            <div
              key={i}
              className={`${styles.reviewItem} ${isCorrect ? styles.correct : styles.wrong}`}
            >
              <div className={styles.reviewHeader}>
                <span className={styles.reviewNum}>Q{i + 1}</span>
                <span>
                  {isCorrect ? "✓ Correct" : `✗ Wrong — Correct: ${q.answer}`}
                </span>
                <span className={styles.reviewTime}>
                  {a?.timeTaken ?? "—"}s
                </span>
              </div>
              <p className={styles.reviewQ}>{q.question}</p>
              <p className={styles.reviewExp}>{q.explanation}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.btnPrimary}
          onClick={() => navigate(`/practice/${navState.companyId}`)}
        >
          Practice Again
        </button>
        <button
          className={styles.btnGhost}
          onClick={() => navigate("/performance")}
        >
          View Performance
        </button>
        <button className={styles.btnGhost} onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
}
