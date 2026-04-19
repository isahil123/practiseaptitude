import React from 'react'
import styles from './SolutionPanel.module.css'

export default function SolutionPanel({ explanation, correct }) {
  return (
    <div className={`${styles.panel} ${correct ? styles.correct : styles.wrong}`}>
      <p className={styles.label}>{correct ? 'Correct!' : 'Incorrect'}</p>
      <p className={styles.exp}>{explanation}</p>
    </div>
  )
}
