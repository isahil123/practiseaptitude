import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { companies } from "../data/companies.js";
import {
  ArrowUpRight,
  Flame,
  Trophy,
  Target,
  Sparkles,
  Building2,
} from "lucide-react";
import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();
  const { state } = useApp();
  const user = state.user;
  const sessions = state.sessions || [];
  const totalQ = sessions.reduce(
    (s, sess) => s + (sess.questions?.length || 0),
    0,
  );
  const totalCorrect = sessions.reduce(
    (s, sess) => s + (sess.answers?.filter((a) => a.correct).length || 0),
    0,
  );
  const accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
  const companyCount = companies.length;

  return (
    <div className={styles.page}>
      <div className={styles.heroShell}>
        <div className={styles.hero}>
          <div className={styles.heroBadge}>
            <Sparkles size={13} />
            <span>Placement Arena 2026</span>
          </div>
          <h1 className={styles.heroTitle}>
            {user?.name?.split(" ")[0]}, sharpen your
            <span className={styles.heroGradient}> aptitude edge</span>
          </h1>
          <p className={styles.heroSub}>
            Curated company practice tracks with progressive difficulty,
            category-wise focus, and measurable growth in every session.
          </p>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <Trophy size={15} className={styles.statIcon} />
              <div>
                <p className={styles.statLabel}>Sessions</p>
                <p className={styles.statValue}>{sessions.length}</p>
              </div>
            </div>
            <div className={styles.stat}>
              <Target size={15} className={styles.statIcon} />
              <div>
                <p className={styles.statLabel}>Questions Solved</p>
                <p className={styles.statValue}>{totalQ}</p>
              </div>
            </div>
            <div className={styles.stat}>
              <Flame size={15} className={styles.statIcon} />
              <div>
                <p className={styles.statLabel}>Accuracy</p>
                <p className={styles.statValue}>{accuracy}%</p>
              </div>
            </div>
          </div>
        </div>

        <aside className={styles.heroRail}>
          <p className={styles.railLabel}>Quick Snapshot</p>
          <div className={styles.railCard}>
            <Building2 size={16} />
            <div>
              <p className={styles.railTitle}>Live Company Tracks</p>
              <p className={styles.railValue}>{companyCount} available</p>
            </div>
          </div>
          <div className={styles.railCard}>
            <Target size={16} />
            <div>
              <p className={styles.railTitle}>Focus Format</p>
              <p className={styles.railValue}>Quant, Logical, Verbal</p>
            </div>
          </div>
          <div className={styles.railCard}>
            <Sparkles size={16} />
            <div>
              <p className={styles.railTitle}>Best Flow</p>
              <p className={styles.railValue}>Daily 2 sessions x 20 min</p>
            </div>
          </div>
        </aside>
      </div>

      <div>
        <div className={styles.sectionTop}>
          <div>
            <p className={styles.sectionLabel}>Challenge Tracks</p>
            <h2 className={styles.sectionTitle}>Choose Your Company Arena</h2>
          </div>
          <p className={styles.sectionMeta}>
            Medium cards, clear details, fast entry
          </p>
        </div>
        <div className={styles.grid}>
          {companies.map((c, i) => (
            <button
              key={c.id}
              className={styles.card}
              onClick={() => navigate(`/practice/${c.id}`)}
              style={{ "--card-color": c.color, animationDelay: `${i * 60}ms` }}
            >
              <div className={styles.cardGlow} />
              <div className={styles.cardTop}>
                <div
                  className={styles.cardBadge}
                  style={{ background: c.color }}
                >
                  {c.name[0]}
                </div>
                <ArrowUpRight size={16} className={styles.cardArrow} />
              </div>
              <h3 className={styles.cardName}>{c.name}</h3>
              <p className={styles.cardExam}>{c.exam}</p>
              <div className={styles.cardFoot}>
                <span className={styles.cardQCount}>
                  {(c.categories?.length || 0) * 10}+ Questions
                </span>
              </div>
              <div className={styles.cardTags}>
                {c.categories.map((cat) => (
                  <span key={cat} className={styles.tag}>
                    {cat}
                  </span>
                ))}
              </div>
            </button>
          ))}

          <div className={styles.ctaCard}>
            <div className={styles.ctaIcon}>
              <Sparkles size={22} />
            </div>
            <h3 className={styles.ctaTitle}>More Companies Incoming</h3>
            <p className={styles.ctaSub}>
              Infosys, Wipro, Cognizant and more curated question banks are on
              the way.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
