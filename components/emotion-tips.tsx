"use client"

import { Lightbulb, BookOpen, Heart, Brain } from "lucide-react"
import type { Emotion } from "@/app/dashboard/page"

interface EmotionTipsProps {
  emotion: Emotion
}

const emotionTips: Record<Emotion, { title: string; tips: string[]; insights: string }> = {
  happy: {
    title: "Happiness Detected",
    tips: [
      "Share your positive energy with others around you",
      "Take note of what made you feel this way",
      "Practice gratitude to prolong this feeling",
    ],
    insights: "Happiness triggers the release of dopamine and serotonin, enhancing cognitive function and creativity.",
  },
  sad: {
    title: "Sadness Detected",
    tips: [
      "It's okay to feel sad - acknowledge your emotions",
      "Try deep breathing exercises to center yourself",
      "Reach out to someone you trust for support",
    ],
    insights: "Sadness can signal a need for reflection or change. It often deepens our capacity for empathy.",
  },
  angry: {
    title: "Anger Detected",
    tips: [
      "Take a few deep breaths before reacting",
      "Try to identify the root cause of your anger",
      "Consider stepping away for a brief cool-down period",
    ],
    insights: "Anger often masks other emotions like fear or hurt. Understanding its source can lead to better resolution.",
  },
  surprised: {
    title: "Surprise Detected",
    tips: [
      "Use this heightened attention to process new information",
      "Embrace the unexpected as an opportunity for growth",
      "Take a moment to assess whether it's a positive or negative surprise",
    ],
    insights: "Surprise temporarily increases focus and attention, making it easier to form new memories.",
  },
  fearful: {
    title: "Fear Detected",
    tips: [
      "Ground yourself by focusing on your five senses",
      "Remember that fear is your body trying to protect you",
      "Break down the source of fear into manageable parts",
    ],
    insights: "Fear activates the amygdala, triggering fight-or-flight responses. Recognizing it helps regain control.",
  },
  disgusted: {
    title: "Disgust Detected",
    tips: [
      "Identify what's triggering this response",
      "Consider if this reaction is proportionate to the trigger",
      "Use this emotion to set healthy boundaries",
    ],
    insights: "Disgust evolved as a protection mechanism and often signals a violation of personal values.",
  },
  neutral: {
    title: "Neutral State Detected",
    tips: [
      "This is a great baseline state for learning",
      "Use this calm moment for reflection or meditation",
      "Practice mindfulness to maintain this balance",
    ],
    insights: "A neutral state indicates emotional equilibrium, ideal for decision-making and complex tasks.",
  },
}

const emotionEmojis: Record<Emotion, string> = {
  happy: "😊",
  sad: "😢",
  angry: "😠",
  surprised: "😲",
  fearful: "😨",
  disgusted: "🤢",
  neutral: "😐",
}

export function EmotionTips({ emotion }: EmotionTipsProps) {
  const data = emotionTips[emotion]

  return (
    <div className="rounded-2xl bg-card border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <Lightbulb className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Learning Assistant</h2>
          <p className="text-xs text-muted-foreground">Tips & insights</p>
        </div>
      </div>

      {/* Current Emotion Header */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/10 mb-6">
        <span className="text-4xl">{emotionEmojis[emotion]}</span>
        <div>
          <h3 className="font-semibold text-foreground">{data.title}</h3>
          <p className="text-xs text-muted-foreground capitalize">Current emotional state</p>
        </div>
      </div>

      {/* Tips Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Heart className="h-4 w-4 text-primary" />
          <h4 className="font-medium text-foreground text-sm">Helpful Tips</h4>
        </div>
        <ul className="space-y-2">
          {data.tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs text-foreground shrink-0">
                {index + 1}
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Insights Section */}
      <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="h-4 w-4 text-primary" />
          <h4 className="font-medium text-foreground text-sm">Scientific Insight</h4>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{data.insights}</p>
      </div>

      {/* Learn More */}
      <div className="mt-4 flex items-center gap-2 text-primary text-sm cursor-pointer hover:underline">
        <BookOpen className="h-4 w-4" />
        <span>Learn more about emotional intelligence</span>
      </div>
    </div>
  )
}
