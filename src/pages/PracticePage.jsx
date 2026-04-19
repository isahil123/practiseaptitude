import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, Zap, Flame } from "lucide-react";
import { companies } from "../data/companies.js";
import { questions as allQ } from "../data/questions.js";
import { useApp } from "../context/AppContext.jsx";
import Badge from "../components/UI/Badge.jsx";
import styles from "./PracticePage.module.css";

const TIME_PER_Q = 60;
const XP_PER_LEVEL = 100;
const CIRCLE = 188.5;
const LETTERS = ["A", "B", "C", "D"];
const FAST_SUBMIT_THRESHOLD = 10;

export default function PracticePage() {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const company = companies.find((c) => c.id === companyId);

  const [category, setCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [seconds, setSeconds] = useState(TIME_PER_Q);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [fiftyUsed, setFiftyUsed] = useState(false);
  const [skipUsed, setSkipUsed] = useState(false);
  const [eliminated, setEliminated] = useState([]);
  const [quickWarning, setQuickWarning] = useState("");

  const q = questions[qIndex];
  const progressPct = questions.length
    ? ((qIndex + (revealed ? 1 : 0)) / questions.length) * 100
    : 0;
  const timerOffset = CIRCLE * (1 - seconds / TIME_PER_Q);

  const shownStreak = useMemo(() => {
    if (streak < 2) return null;
    if (streak === 2) return "2x combo!";
    if (streak === 3) return "3x combo!";
    if (streak === 4) return "4x combo!";
    return "5x insane!";
  }, [streak]);

  function finalizeSession(finalAnswers) {
    const finalScore = finalAnswers.filter((a) => a.correct).length;
    dispatch({
      type: "END_SESSION",
      payload: { score: finalScore, answers: finalAnswers },
    });
    navigate("/result", {
      state: { answers: finalAnswers, questions, companyId, category, company },
    });
  }

  function gotoNext(nextAnswers) {
    if (qIndex + 1 >= questions.length) {
      finalizeSession(nextAnswers);
      return;
    }
    setQIndex((v) => v + 1);
    setSelected(null);
    setRevealed(false);
    setSeconds(TIME_PER_Q);
    setEliminated([]);
    setQuickWarning("");
  }

  function awardXp(gained) {
    setXp((current) => {
      const total = current + gained;
      if (total >= XP_PER_LEVEL) {
        setLevel((lv) => lv + Math.floor(total / XP_PER_LEVEL));
      }
      return total % XP_PER_LEVEL;
    });
  }

  function onTimeout() {
    if (revealed) return;
    const nextLives = Math.max(lives - 1, 0);
    const nextAnswers = [
      ...answers,
      { selectedOption: null, timeTaken: TIME_PER_Q, correct: false },
    ];
    setAnswers(nextAnswers);
    setRevealed(true);
    setSelected(null);
    setStreak(0);
    setLives(nextLives);
    setQuickWarning("");

    if (nextLives === 0) {
      setTimeout(() => finalizeSession(nextAnswers), 220);
    }
  }

  useEffect(() => {
    if (!category || !questions.length || revealed) return;
    const id = setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          clearInterval(id);
          onTimeout();
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [category, questions.length, qIndex, revealed]);

  function startCategory(cat) {
    const pool = allQ[companyId]?.[cat] ?? [];
    if (!pool.length) {
      alert(
        "No questions available yet for this category. Add them in questions.js!",
      );
      return;
    }
    setCategory(cat);
    setQuestions(pool);
    setQIndex(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
    setSeconds(TIME_PER_Q);
    setLives(3);
    setScore(0);
    setStreak(0);
    setXp(0);
    setLevel(1);
    setFiftyUsed(false);
    setSkipUsed(false);
    setEliminated([]);
    setQuickWarning("");
    dispatch({
      type: "START_SESSION",
      payload: {
        companyId,
        category: cat,
        company,
        questions: pool,
        answers: [],
        startedAt: Date.now(),
      },
    });
  }

  function handleSelect(letter) {
    if (revealed || eliminated.includes(letter) || !q) return;

    const spent = TIME_PER_Q - seconds;
    const isCorrect = letter === q.answer;
    const submittedTooFast = spent < FAST_SUBMIT_THRESHOLD;
    const nextAnswers = [
      ...answers,
      { selectedOption: letter, timeTaken: spent, correct: isCorrect },
    ];

    setSelected(letter);
    setRevealed(true);
    setAnswers(nextAnswers);
    setQuickWarning(
      submittedTooFast
        ? `Warning: submitted in under ${FAST_SUBMIT_THRESHOLD} seconds. Recheck carefully.`
        : "",
    );
    dispatch({
      type: "SUBMIT_ANSWER",
      payload: {
        questionIndex: qIndex,
        selectedOption: letter,
        timeTaken: spent,
      },
    });

    if (isCorrect) {
      const combo = Math.min(streak, 5) * 6;
      const speed = Math.ceil(seconds / 3);
      const gained = 10 + combo + speed;
      setScore((s) => s + gained);
      setStreak((s) => s + 1);
      awardXp(gained);
      return;
    }

    const nextLives = Math.max(lives - 1, 0);
    setStreak(0);
    setLives(nextLives);
    if (nextLives === 0) {
      setTimeout(() => finalizeSession(nextAnswers), 220);
    }
  }

  function handleNext() {
    if (!revealed) return;
    gotoNext(answers);
  }

  function useFifty() {
    if (fiftyUsed || revealed || !q) return;
    const wrongLetters = LETTERS.filter((letter) => letter !== q.answer);
    setEliminated(wrongLetters.slice(0, 2));
    setFiftyUsed(true);
  }

  function useSkip() {
    if (skipUsed || revealed) return;
    const nextAnswers = [
      ...answers,
      { selectedOption: null, timeTaken: TIME_PER_Q - seconds, correct: false },
    ];
    setAnswers(nextAnswers);
    setStreak(0);
    setSkipUsed(true);
    setQuickWarning("");
    gotoNext(nextAnswers);
  }

  function optionState(letter) {
    if (eliminated.includes(letter) && !revealed) return styles.optDim;
    if (!revealed || !q) return "";
    if (letter === q.answer) return styles.optCorrect;
    if (letter === selected && letter !== q.answer) return styles.optWrong;
    return styles.optDim;
  }

  function timerColor() {
    if (seconds <= 4) return "#ff4d6d";
    if (seconds <= 8) return "#f5a623";
    return "#7c5cfc";
  }

  function circleClass(i) {
    if (i < qIndex) return styles.qdotDone;
    if (i === qIndex) return styles.qdotCurrent;
    return "";
  }

  if (!company) return <p>Company not found.</p>;

  if (!category) {
    return (
      <div className={styles.picker}>
        <h1 className={styles.title}>{company.name}</h1>
        <p className={styles.sub}>Select a category to begin</p>
        <div className={styles.catGrid}>
          {company.categories.map((cat) => (
            <button
              key={cat}
              className={styles.catCard}
              onClick={() => startCategory(cat)}
            >
              <Badge label={cat} />
              <p className={styles.catName}>{cat}</p>
              <p className={styles.catCount}>
                {allQ[companyId]?.[cat]?.length ?? 0} questions
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <Zap size={14} />
          </div>
          <span className={styles.brandName}>PrepArena</span>
        </div>
        <div className={styles.categoryPill}>{category}</div>
      </div>

      <div className={styles.hud}>
        <div className={styles.lives}>
          {[0, 1, 2].map((h) => (
            <Heart
              key={h}
              size={18}
              className={`${styles.heart} ${h >= lives ? styles.heartDead : ""}`}
              fill={h < lives ? "#ff4d6d" : "none"}
            />
          ))}
        </div>
        <div className={styles.xpSection}>
          <div className={styles.xpMeta}>
            <span>LVL {level}</span>
            <span>
              {xp} / {XP_PER_LEVEL} XP
            </span>
          </div>
          <div className={styles.xpTrack}>
            <div className={styles.xpFill} style={{ width: `${xp}%` }} />
          </div>
        </div>
        <div className={styles.scoreBox}>{score}</div>
      </div>

      <div className={styles.streakWrap}>
        {shownStreak && (
          <div className={styles.streakChip}>
            <Flame size={12} /> {shownStreak}
          </div>
        )}
      </div>

      <div className={styles.timerWrap}>
        <div className={styles.timerRing}>
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle
              cx="36"
              cy="36"
              r="30"
              fill="none"
              stroke="#1c1c28"
              strokeWidth="5"
            />
            <circle
              cx="36"
              cy="36"
              r="30"
              fill="none"
              stroke={timerColor()}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={CIRCLE}
              strokeDashoffset={timerOffset}
              style={{ transition: "stroke-dashoffset .9s linear, stroke .3s" }}
            />
          </svg>
          <div className={styles.timerRingNum}>{seconds}</div>
        </div>
      </div>

      <div className={styles.qcard}>
        <div className={styles.qcardTop}>
          <div className={styles.qnum}>
            Q {qIndex + 1} / {questions.length}
          </div>
          <div className={styles.qprogressDots}>
            {questions.map((_, i) => (
              <span key={i} className={`${styles.qdot} ${circleClass(i)}`} />
            ))}
          </div>
        </div>
        <div className={styles.qtext}>{q.question}</div>
      </div>

      <div className={styles.opts}>
        {q.options.map((opt, i) => {
          const letter = LETTERS[i];
          const stateClass = optionState(letter);
          const isDisabled = revealed || eliminated.includes(letter);
          return (
            <button
              key={letter}
              className={`${styles.opt} ${stateClass}`}
              onClick={() => handleSelect(letter)}
              disabled={isDisabled}
            >
              <span className={styles.optKey}>{letter}</span>
              <span className={styles.optTxt}>{opt}</span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className={styles.explain}>
          {quickWarning && (
            <div className={styles.quickWarn}>{quickWarning}</div>
          )}
          <div className={styles.explainLabel}>How to solve</div>
          <div className={styles.explainTxt}>{q.explanation}</div>
        </div>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.lifelines}>
          <button
            className={styles.llBtn}
            onClick={useFifty}
            disabled={fiftyUsed || revealed}
          >
            50 / 50
          </button>
          <button
            className={styles.llBtn}
            onClick={useSkip}
            disabled={skipUsed || revealed}
          >
            Skip
          </button>
        </div>
        {revealed && (
          <button className={styles.nextBtn} onClick={handleNext}>
            {qIndex + 1 >= questions.length ? "Finish" : "Next"}
          </button>
        )}
      </div>

      <div className={styles.progressMeta}>
        Progress {Math.round(progressPct)}%
      </div>
    </div>
  );
}
