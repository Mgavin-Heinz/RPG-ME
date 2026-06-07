import { useState } from "react"
import { THEMES } from "../data/questions"
import styles from "./Landing.module.css"

export default function Landing({ onStart }) {
  const [selectedTheme, setSelectedTheme] = useState(null)

  function handleStart() {
    if (!selectedTheme) return
    onStart(selectedTheme)
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Who are you, really?</h1>
      <p className={styles.subtitle}>
        Answer 6 questions. Get your RPG character sheet. Share it.
      </p>

      <div className={styles.themeGrid}>
        {THEMES.map(theme => (
          <button
            key={theme.id}
            className={`${styles.themeCard} ${selectedTheme === theme.id ? styles.selected : ""}`}
            onClick={() => setSelectedTheme(theme.id)}
          >
            <span>{theme.emoji}</span>
            <span className={styles.themeName}>{theme.name}</span>
            <span className={styles.themeDesc}>{theme.description}</span>
          </button>
        ))}
      </div>

      <button className={styles.startBtn} onClick={handleStart} disabled={!selectedTheme}>
        Begin your quest →
      </button>
    </div>
  )
}