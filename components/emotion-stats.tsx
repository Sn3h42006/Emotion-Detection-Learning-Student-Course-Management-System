"use client"

import { BarChart3 } from "lucide-react"
import type { EmotionRecord, Emotion } from "@/app/dashboard/page"

interface EmotionStatsProps {
  history: EmotionRecord[]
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

const emotionColors: Record<Emotion, string> = {
  happy: "bg-[oklch(0.80_0.18_90)]",
  sad: "bg-[oklch(0.55_0.15_250)]",
  angry: "bg-[oklch(0.60_0.25_25)]",
  surprised: "bg-[oklch(0.75_0.20_50)]",
  fearful: "bg-[oklch(0.60_0.15_280)]",
  disgusted: "bg-[oklch(0.55_0.18_150)]",
  neutral: "bg-[oklch(0.60_0.05_260)]",
}

export function EmotionStats({ history }: EmotionStatsProps) {
  // Calculate emotion distribution
  const emotionCounts = history.reduce((acc, record) => {
    acc[record.emotion] = (acc[record.emotion] || 0) + 1
    return acc
  }, {} as Record<Emotion, number>)

  const totalCount = history.length
  const sortedEmotions = Object.entries(emotionCounts)
    .sort((a, b) => b[1] - a[1]) as [Emotion, number][]

  // Calculate average confidence
  const avgConfidence = history.length > 0
    ? history.reduce((sum, r) => sum + r.confidence, 0) / history.length
    : 0

  // Find dominant emotion
  const dominantEmotion = sortedEmotions.length > 0 ? sortedEmotions[0][0] : null

  return (
    <div className="rounded-2xl bg-card border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Session Statistics</h2>
          <p className="text-xs text-muted-foreground">Emotion distribution</p>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-muted-foreground text-sm">No data yet</p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-3 rounded-xl bg-muted/30">
              <p className="text-xs text-muted-foreground mb-1">Dominant Emotion</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{dominantEmotion ? emotionEmojis[dominantEmotion] : "—"}</span>
                <span className="font-semibold text-foreground capitalize">{dominantEmotion || "—"}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-muted/30">
              <p className="text-xs text-muted-foreground mb-1">Avg. Confidence</p>
              <p className="text-2xl font-bold text-primary">{Math.round(avgConfidence * 100)}%</p>
            </div>
          </div>

          {/* Distribution Bars */}
          <div className="space-y-3">
            {sortedEmotions.map(([emotion, count]) => {
              const percentage = (count / totalCount) * 100
              return (
                <div key={emotion} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span>{emotionEmojis[emotion]}</span>
                      <span className="text-foreground capitalize">{emotion}</span>
                    </div>
                    <span className="text-muted-foreground">{Math.round(percentage)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${emotionColors[emotion]}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Emotions not detected */}
          {(Object.keys(emotionEmojis) as Emotion[])
            .filter((e) => !emotionCounts[e])
            .length > 0 && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Not detected:</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(emotionEmojis) as Emotion[])
                  .filter((e) => !emotionCounts[e])
                  .map((emotion) => (
                    <span
                      key={emotion}
                      className="text-xs px-2 py-1 rounded-full bg-muted/50 text-muted-foreground"
                    >
                      {emotionEmojis[emotion]} {emotion}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
