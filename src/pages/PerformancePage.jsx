// src/pages/PerformancePage.jsx
import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  Flame,
  Target,
  Clock,
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  ArrowRight,
  Brain,
} from "lucide-react";
import styles from "./PerformancePage.module.css";

// ── helpers ──────────────────────────────────────────────────
function getLevel(accuracy) {
  if (accuracy >= 85) return { label: "Expert", color: "#34d399", next: 100 };
  if (accuracy >= 70) return { label: "Advanced", color: "#22d3ee", next: 85 };
  if (accuracy >= 50)
    return { label: "Intermediate", color: "#8b5cf6", next: 70 };
  return { label: "Beginner", color: "#fbbf24", next: 50 };
}

function getReadinessColor(pct) {
  if (pct >= 80) return "#34d399";
  if (pct >= 60) return "#22d3ee";
  if (pct >= 40) return "#fbbf24";
  return "#f87171";
}

function getCoachInsight(topicStats, accuracy, streak) {
  const weak = topicStats.filter((t) => t.accuracy < 50);
  const strong = topicStats.filter((t) => t.accuracy >= 80);
  if (topicStats.length === 0)
    return [
      "Start practicing to unlock personalised coaching insights! Pick any company from the Home page.",
    ];
  const tips = [];
  if (weak.length > 0)
    tips.push(
      `🎯 Focus on ${weak.map((t) => t.topic).join(", ")} — your accuracy there is below 50%. Try the Topic Drill mode.`,
    );
  if (strong.length > 0)
    tips.push(
      `✅ You're crushing it in ${strong.map((t) => t.topic).join(", ")}! Keep that momentum going.`,
    );
  if (streak >= 5)
    tips.push(
      `🔥 You're on a ${streak}-question streak! Attempt harder questions now.`,
    );
  if (accuracy < 60)
    tips.push(
      `📚 Overall accuracy is ${accuracy}%. Review your wrong answers — solutions are in the Results page.`,
    );
  if (accuracy >= 80)
    tips.push(
      `🚀 You're placement-ready! Try Mock Test mode for a full simulation.`,
    );
  return tips.length > 0
    ? tips
    : ["Keep practicing consistently — aim for 10 questions a day!"];
}

// ── component ────────────────────────────────────────────────
export default function PerformancePage() {
  const { state } = useApp();
  const navigate = useNavigate();
  const sessions = state.sessions || [];

  const stats = useMemo(() => {
    const totalQ = sessions.reduce(
      (s, sess) => s + (sess.questions?.length || 0),
      0,
    );
    const totalCorrect = sessions.reduce(
      (s, sess) => s + (sess.answers?.filter((a) => a.correct).length || 0),
      0,
    );
    const allTimes = sessions.flatMap(
      (s) => s.answers?.map((a) => a.timeTaken || 0) || [],
    );
    const avgTime = allTimes.length
      ? Math.round(allTimes.reduce((a, b) => a + b, 0) / allTimes.length)
      : 0;
    const accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

    // streak
    let streak = 0;
    const allAnswers = sessions.flatMap((s) => s.answers || []);
    for (let i = allAnswers.length - 1; i >= 0; i--) {
      if (allAnswers[i].correct) streak++;
      else break;
    }

    // topic stats
    const topicMap = {};
    sessions.forEach((sess) => {
      const cat = sess.category || "General";
      if (!topicMap[cat]) topicMap[cat] = { correct: 0, total: 0, time: [] };
      sess.answers?.forEach((a, i) => {
        topicMap[cat].total++;
        if (a.correct) topicMap[cat].correct++;
        if (a.timeTaken) topicMap[cat].time.push(a.timeTaken);
      });
    });
    const topicStats = Object.entries(topicMap)
      .map(([topic, d]) => ({
        topic,
        accuracy: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
        total: d.total,
        correct: d.correct,
        avgTime: d.time.length
          ? Math.round(d.time.reduce((a, b) => a + b, 0) / d.time.length)
          : 0,
      }))
      .sort((a, b) => b.total - a.total);

    // company stats
    const companyMap = {};
    sessions.forEach((sess) => {
      const co = sess.company?.name || "Unknown";
      if (!companyMap[co]) companyMap[co] = { correct: 0, total: 0 };
      sess.answers?.forEach((a) => {
        companyMap[co].total++;
        if (a.correct) companyMap[co].correct++;
      });
    });
    const companyStats = Object.entries(companyMap).map(([name, d]) => ({
      name,
      accuracy: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
      total: d.total,
    }));

    // recent attempts (last 10)
    const recentAttempts = [];
    for (
      let si = sessions.length - 1;
      si >= 0 && recentAttempts.length < 10;
      si--
    ) {
      const sess = sessions[si];
      sess.answers
        ?.slice()
        .reverse()
        .forEach((a, i) => {
          if (recentAttempts.length >= 10) return;
          recentAttempts.push({
            topic: sess.category || "General",
            company: sess.company?.name || "—",
            correct: a.correct,
            time: a.timeTaken || 0,
            difficulty:
              a.timeTaken > 40 ? "Hard" : a.timeTaken > 20 ? "Medium" : "Easy",
          });
        });
    }

    // radar data
    const radarData = ["Quantitative", "Logical", "Verbal"].map((cat) => ({
      topic: cat,
      score: topicMap[cat]
        ? Math.round((topicMap[cat].correct / topicMap[cat].total) * 100)
        : 0,
    }));

    // module readiness
    const modules = [
      { name: "Quantitative Aptitude", icon: "🔢", key: "Quantitative" },
      { name: "Logical Reasoning", icon: "🧩", key: "Logical" },
      { name: "Verbal Ability", icon: "📝", key: "Verbal" },
    ].map((m) => ({
      ...m,
      pct: topicMap[m.key]
        ? Math.round((topicMap[m.key].correct / topicMap[m.key].total) * 100)
        : 0,
      attempts: topicMap[m.key]?.total || 0,
    }));

    const level = getLevel(accuracy);
    const coach = getCoachInsight(topicStats, accuracy, streak);
    const weakest = topicStats.sort((a, b) => a.accuracy - b.accuracy)[0];

    return {
      totalQ,
      totalCorrect,
      accuracy,
      avgTime,
      streak,
      topicStats,
      companyStats,
      recentAttempts,
      radarData,
      modules,
      level,
      coach,
      weakest,
    };
  }, [sessions]);

  const isEmpty = sessions.length === 0;

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Performance Hub</h1>
          <p className={styles.subtitle}>
            Your complete placement readiness dashboard
          </p>
        </div>
        <button className={styles.practiceBtn} onClick={() => navigate("/")}>
          <Zap size={15} /> Practice Now <ArrowRight size={15} />
        </button>
      </div>

      {/* KPI Row */}
      <div className={styles.kpiRow}>
        <div className={styles.kpi}>
          <div
            className={styles.kpiIcon}
            style={{ background: "rgba(139,92,246,0.15)" }}
          >
            <Target size={18} color="#8b5cf6" />
          </div>
          <div>
            <p className={styles.kpiLabel}>Overall Accuracy</p>
            <p
              className={styles.kpiValue}
              style={{
                color: isEmpty
                  ? "var(--tx-3)"
                  : getReadinessColor(stats.accuracy),
              }}
            >
              {isEmpty ? "—" : `${stats.accuracy}%`}
            </p>
            <p className={styles.kpiSub}>
              {isEmpty
                ? "No attempts yet"
                : `${stats.totalCorrect}/${stats.totalQ} correct`}
            </p>
          </div>
        </div>

        <div className={styles.kpi}>
          <div
            className={styles.kpiIcon}
            style={{ background: "rgba(34,211,238,0.1)" }}
          >
            <BookOpen size={18} color="#22d3ee" />
          </div>
          <div>
            <p className={styles.kpiLabel}>Questions Solved</p>
            <p className={styles.kpiValue}>{stats.totalQ || "0"}</p>
            <p className={styles.kpiSub}>{sessions.length} sessions</p>
          </div>
        </div>

        <div className={styles.kpi}>
          <div
            className={styles.kpiIcon}
            style={{ background: "rgba(251,191,36,0.1)" }}
          >
            <Clock size={18} color="#fbbf24" />
          </div>
          <div>
            <p className={styles.kpiLabel}>Avg Time / Q</p>
            <p className={styles.kpiValue}>
              {isEmpty ? "—" : `${stats.avgTime}s`}
            </p>
            <p className={styles.kpiSub}>
              {stats.avgTime < 30
                ? "Fast 🔥"
                : stats.avgTime < 60
                  ? "On track"
                  : "Needs speed"}
            </p>
          </div>
        </div>

        <div className={styles.kpi}>
          <div
            className={styles.kpiIcon}
            style={{ background: "rgba(248,113,113,0.1)" }}
          >
            <Flame size={18} color="#f87171" />
          </div>
          <div>
            <p className={styles.kpiLabel}>Correct Streak</p>
            <p className={styles.kpiValue}>{stats.streak}</p>
            <p className={styles.kpiSub}>
              {stats.streak >= 5 ? "🔥 On fire!" : "Keep going!"}
            </p>
          </div>
        </div>

        <div
          className={`${styles.kpi} ${styles.kpiLevel}`}
          style={{ borderColor: `${stats.level.color}30` }}
        >
          <div
            className={styles.kpiIcon}
            style={{ background: `${stats.level.color}15` }}
          >
            <TrendingUp size={18} color={stats.level.color} />
          </div>
          <div>
            <p className={styles.kpiLabel}>Level</p>
            <p className={styles.kpiValue} style={{ color: stats.level.color }}>
              {stats.level.label}
            </p>
            <p className={styles.kpiSub}>Next: {stats.level.next}% accuracy</p>
          </div>
        </div>

        {stats.weakest && (
          <div
            className={styles.kpi}
            style={{ borderColor: "rgba(248,113,113,0.2)" }}
          >
            <div
              className={styles.kpiIcon}
              style={{ background: "rgba(248,113,113,0.1)" }}
            >
              <AlertTriangle size={18} color="#f87171" />
            </div>
            <div>
              <p className={styles.kpiLabel}>Weakest Topic</p>
              <p
                className={styles.kpiValue}
                style={{ color: "#f87171", fontSize: "var(--t-lg)" }}
              >
                {stats.weakest.topic}
              </p>
              <p className={styles.kpiSub}>
                {stats.weakest.accuracy}% accuracy
              </p>
            </div>
          </div>
        )}
      </div>

      {isEmpty ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📊</div>
          <h2 className={styles.emptyTitle}>No data yet</h2>
          <p className={styles.emptySub}>
            Complete a practice session to unlock your full analytics dashboard
          </p>
          <button className={styles.emptyBtn} onClick={() => navigate("/")}>
            Start Practicing →
          </button>
        </div>
      ) : (
        <>
          {/* Main grid */}
          <div className={styles.mainGrid}>
            {/* Radar Chart */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <Brain size={16} color="var(--purple)" />
                <h2 className={styles.panelTitle}>Topic Snapshot</h2>
              </div>
              <div className={styles.radarWrap}>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart
                    data={stats.radarData}
                    margin={{ top: 10, right: 20, bottom: 10, left: 20 }}
                  >
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis
                      dataKey="topic"
                      tick={{
                        fill: "#9896ab",
                        fontSize: 12,
                        fontFamily: "Satoshi",
                      }}
                    />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.15}
                      strokeWidth={2}
                      dot={{ fill: "#8b5cf6", r: 4 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart - Topic Accuracy */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <Target size={16} color="var(--cyan)" />
                <h2 className={styles.panelTitle}>Performance by Topic</h2>
                <span className={styles.panelSub}>Accuracy across topics</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={stats.topicStats}
                  margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
                >
                  <XAxis
                    dataKey="topic"
                    tick={{ fill: "#9896ab", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#9896ab", fontSize: 11 }}
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#12121a",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "10px",
                      color: "#f4f3fa",
                      fontSize: 12,
                    }}
                    formatter={(v) => [`${v}%`, "Accuracy"]}
                  />
                  <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                    {stats.topicStats.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={
                          entry.accuracy >= 70
                            ? "#34d399"
                            : entry.accuracy >= 50
                              ? "#8b5cf6"
                              : "#f87171"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Module Readiness */}
          <div className={styles.panel} style={{ marginBottom: "var(--s-6)" }}>
            <div className={styles.panelHeader}>
              <CheckCircle size={16} color="var(--green)" />
              <h2 className={styles.panelTitle}>Module Readiness</h2>
              <span className={styles.panelSub}>
                Technical & non-technical modules
              </span>
            </div>
            <div className={styles.moduleGrid}>
              {stats.modules.map((m) => (
                <div key={m.key} className={styles.moduleCard}>
                  <div className={styles.moduleTop}>
                    <span className={styles.moduleIcon}>{m.icon}</span>
                    <span className={styles.moduleName}>{m.name}</span>
                    <span
                      className={styles.modulePct}
                      style={{ color: getReadinessColor(m.pct) }}
                    >
                      {m.attempts > 0 ? `${m.pct}%` : "No data"}
                    </span>
                  </div>
                  <div className={styles.moduleBar}>
                    <div
                      className={styles.moduleBarFill}
                      style={{
                        width: `${m.pct}%`,
                        background: getReadinessColor(m.pct),
                      }}
                    />
                  </div>
                  <p className={styles.moduleAttempts}>
                    {m.attempts} questions attempted
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom grid: Recent Attempts + Coach */}
          <div className={styles.bottomGrid}>
            {/* Recent Attempts */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <Clock size={16} color="var(--yellow)" />
                <h2 className={styles.panelTitle}>Recent Attempts</h2>
                <span className={styles.panelSub}>Last 10 questions</span>
              </div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Topic</th>
                      <th>Company</th>
                      <th>Difficulty</th>
                      <th>Result</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentAttempts.map((r, i) => (
                      <tr key={i}>
                        <td>
                          <span className={styles.topicTag}>{r.topic}</span>
                        </td>
                        <td className={styles.txMuted}>{r.company}</td>
                        <td>
                          <span
                            className={styles.diffBadge}
                            style={{
                              color:
                                r.difficulty === "Hard"
                                  ? "#f87171"
                                  : r.difficulty === "Medium"
                                    ? "#fbbf24"
                                    : "#34d399",
                              background:
                                r.difficulty === "Hard"
                                  ? "rgba(248,113,113,0.1)"
                                  : r.difficulty === "Medium"
                                    ? "rgba(251,191,36,0.1)"
                                    : "rgba(52,211,153,0.1)",
                            }}
                          >
                            {r.difficulty}
                          </span>
                        </td>
                        <td>
                          <span
                            className={styles.resultBadge}
                            style={{
                              color: r.correct ? "#34d399" : "#f87171",
                              background: r.correct
                                ? "rgba(52,211,153,0.1)"
                                : "rgba(248,113,113,0.1)",
                            }}
                          >
                            {r.correct ? "✓ Correct" : "✗ Wrong"}
                          </span>
                        </td>
                        <td className={styles.txMuted}>{r.time}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Coach Insights */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <Brain size={16} color="var(--pink)" />
                <h2 className={styles.panelTitle}>Coach Insights</h2>
                <span className={styles.panelSub}>
                  Personalised next-step advice
                </span>
              </div>
              <div className={styles.coachList}>
                {stats.coach.map((tip, i) => (
                  <div key={i} className={styles.coachTip}>
                    <div
                      className={styles.coachDot}
                      style={{
                        background:
                          i === 0
                            ? "var(--purple)"
                            : i === 1
                              ? "var(--cyan)"
                              : "var(--green)",
                      }}
                    />
                    <p>{tip}</p>
                  </div>
                ))}
              </div>
              {/* Company breakdown */}
              {stats.companyStats.length > 0 && (
                <div className={styles.companyBreakdown}>
                  <p className={styles.breakdownLabel}>By Company</p>
                  {stats.companyStats.map((c) => (
                    <div key={c.name} className={styles.companyRow}>
                      <span className={styles.coName}>{c.name}</span>
                      <div className={styles.coBar}>
                        <div
                          className={styles.coBarFill}
                          style={{ width: `${c.accuracy}%` }}
                        />
                      </div>
                      <span className={styles.coAcc}>{c.accuracy}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
