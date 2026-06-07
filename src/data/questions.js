export const THEMES = [
  { id: "dark",  name: "Dark Fantasy", description: "Parchment, gothic, candlelight", emoji: "🏰", locked: false },
  { id: "cyber", name: "Cyberpunk",     description: "Neon, holographic, glitch",      emoji: "⚡", locked: false },
  { id: "anime", name: "Anime RPG",     description: "Colorful, bold, gacha-style",    emoji: "✨", locked: false },
  { id: "pixel", name: "Retro Pixel",   description: "8-bit, classic RPG vibes",       emoji: "🎮", locked: true  }
]

export const QUESTIONS = [
  {
    id: 1,
    text: "It's Saturday, no obligations, no phone. What are you actually doing?",
    type: "options",
    options: [
      "Deep in a creative project",
      "Out somewhere — moving, exploring",
      "Reading, watching, absorbing something",
      "With people I care about",
      "Honestly probably just resting"
    ]
  },
  {
    id: 2,
    text: "Someone is wrong on the internet. You:",
    type: "options",
    options: [
      "Ignore it, not my problem",
      "Respond with a very long, sourced rebuttal",
      "Make a joke about it",
      "Genuinely try to understand why they think that",
      "Screenshot and send it to a friend"
    ]
  },
  {
    id: 3,
    text: "Your friend group comes to you when they need...",
    type: "free",
    placeholder: "e.g. someone to talk through a problem, honest advice..."
  },
  {
    id: 4,
    text: "What thing do you keep meaning to fix about yourself but honestly probably won't?",
    type: "options",
    options: [
      "I overthink everything to death",
      "I go all-in then completely disappear",
      "I avoid conflict until I explode",
      "I say yes when I mean no",
      "I start things I never finish"
    ]
  },
  {
    id: 5,
    text: "What could you talk about for 3 hours straight without noticing the time?",
    type: "free",
    placeholder: "Be specific — not just 'music' but what about it..."
  },
  {
    id: 6,
    text: "Pick the sentence that's most true:",
    type: "options",
    options: [
      "I make plans and actually stick to them",
      "I make plans then immediately ignore them",
      "I don't make plans — things just happen",
      "What even is a plan"
    ]
  }
]