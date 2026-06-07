import { useState } from "react"           // bring in useState from React
import Landing from "./pages/Landing.jsx"  // bring in Landing component
import Quiz from "./pages/Quiz.jsx"        // bring in Quiz component

export default function App() {            // App is the main component, export it so main.jsx can use it

  const [screen, setScreen] = useState("landing")      // tracks which screen we're on, starts on landing
  const [selectedTheme, setSelectedTheme] = useState(null)  // tracks which theme user picked, starts empty
  const [answers, setAnswers] = useState([])            // tracks quiz answers, starts as empty array

  // Landing calls this when user picks a theme and clicks start
  function handleStart(theme) {
    setSelectedTheme(theme)   // save the theme they picked
    setScreen("quiz")         // switch to quiz screen
  }

  // Quiz calls this when user finishes all 6 questions
  function handleComplete(userAnswers) {
    setAnswers(userAnswers)   // save all their answers
    setScreen("result")       // switch to result screen (we'll build this next)
  }

  return (
    <div>
      {screen === "landing" && <Landing onStart={handleStart} />}
      {screen === "quiz" && <Quiz onComplete={handleComplete} />}
      {screen === "result" && <div>Result coming soon</div>}
    </div>
  )
}