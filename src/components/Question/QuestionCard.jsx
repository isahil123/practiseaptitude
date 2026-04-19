import React from 'react'
import OptionButton from './OptionButton.jsx'
import styles from './QuestionCard.module.css'

export default function QuestionCard({ question, qIndex, total, selected, onSelect, revealed }) {
  return (
    <div className={styles.card}>
      <p className={styles.counter}>Question {qIndex + 1} of {total}</p>
      <h2 className={styles.qtext}>{question.question}</h2>
      <div className={styles.options}>
        {question.options.map((opt, i) => {
          const letter = ['A','B','C','D'][i]
          let state = 'idle'
          if (revealed) {
            if (letter === question.answer) state = 'correct'
            else if (letter === selected) state = 'wrong'
          } else if (letter === selected) state = 'selected'
          return (
            <OptionButton
              key={letter}
              letter={letter}
              text={opt}
              state={state}
              disabled={revealed}
              onClick={() => onSelect(letter)}
            />
          )
        })}
      </div>
    </div>
  )
}
