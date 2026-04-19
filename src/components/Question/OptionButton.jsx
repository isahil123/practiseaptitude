import React from 'react'
import styles from './OptionButton.module.css'

export default function OptionButton({ letter, text, state, onClick, disabled }) {
  return (
    <button
      className={`${styles.btn} ${styles[state]}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className={styles.letter}>{letter}</span>
      <span className={styles.text}>{text}</span>
    </button>
  )
}
