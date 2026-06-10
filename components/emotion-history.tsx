"use client"

import { Clock, TrendingUp } from "lucide-react"
import type { EmotionRecord, Emotion } from "@/app/dashboard/page"

interface EmotionHistoryProps {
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

export function EmotionHistory({ history }: EmotionHistoryProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  }

  if (history.length === 0) {
    return (
      <div className="rounded-2xl bg-card border border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-muted">
            <Clock className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Emotion Timeline</h2>
            <p className="text-xs text-muted-foreground">Recent emotion detections</p>
          </div>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground">No emotions detected yet.</p>
          <p className="text-sm text-muted-foreground mt-1">Start the camera to begin tracking</p>
        </div>
      </div>
    )
  }

  // Create timeline visualization
  const reversedHistory = [...history].reverse().slice(0, 10)

  return (
    <div className="rounded-2xl bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Emotion Timeline</h2>
            <p className="text-xs text-muted-foreground">Last {history.length} detections</p>
          </div>
        </div>
      </div>

      {/* Timeline Bar */}
      <div className="mb-6">
        <div className="flex gap-1 h-8 rounded-lg overflow-hidden">
          {history.slice(-30).map((record, index) => (
            <div
              key={index}
              className={`flex-1 ${emotionColors[record.emotion]} transition-all hover:scale-y-110`}
              title={`${record.emotion} - ${Math.round(record.confidence * 100)}%`}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>30s ago</span>
          <span>Now</span>
        </div>
      </div>

      {/* Recent List */}
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {reversedHistory.map((record, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{emotionEmojis[record.emotion]}</span>
              <div>
                <p className="font-medium text-foreground capitalize">{record.emotion}</p>
                <p className="text-xs text-muted-foreground">{formatTime(record.timestamp)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-foreground">{Math.round(record.confidence * 100)}%</p>
              <p className="text-xs text-muted-foreground">confidence</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
