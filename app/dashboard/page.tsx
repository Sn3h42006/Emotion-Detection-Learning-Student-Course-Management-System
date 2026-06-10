"use client"

import { useState, useEffect } from "react"
import { Brain, Settings, HelpCircle, LogOut, Zap, TrendingUp, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { EmotionDetector } from "@/components/emotion-detector"
import { EmotionHistory } from "@/components/emotion-history"
import { EmotionStats } from "@/components/emotion-stats"
import { EmotionTips } from "@/components/emotion-tips"
import { CourseRecommendations } from "@/components/course-recommendations"

export type Emotion = "happy" | "sad" | "angry" | "surprised" | "fearful" | "disgusted" | "neutral"

export interface EmotionRecord {
  emotion: Emotion
  confidence: number
  timestamp: Date
}

export default function DashboardPage() {
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>("neutral")
  const [confidence, setConfidence] = useState(0)
  const [emotionHistory, setEmotionHistory] = useState<EmotionRecord[]>([])
  const [sessionTime, setSessionTime] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleEmotionDetected = (emotion: Emotion, conf: number) => {
    setCurrentEmotion(emotion)
    setConfidence(conf)
    
    // Add to history every 2 seconds to avoid too many records
    setEmotionHistory((prev) => {
      const now = new Date()
      const lastRecord = prev[prev.length - 1]
      if (!lastRecord || now.getTime() - lastRecord.timestamp.getTime() > 2000) {
        return [...prev.slice(-29), { emotion, confidence: conf, timestamp: now }]
      }
      return prev
    })
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">EALA</span>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <HelpCircle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Settings className="h-5 w-5" />
            </Button>
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <LogOut className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard 
            icon={<Zap className="h-4 w-4" />}
            label="Current Emotion"
            value={currentEmotion.charAt(0).toUpperCase() + currentEmotion.slice(1)}
            accent
          />
          <StatCard 
            icon={<TrendingUp className="h-4 w-4" />}
            label="Confidence"
            value={`${Math.round(confidence * 100)}%`}
          />
          <StatCard 
            icon={<Clock className="h-4 w-4" />}
            label="Session Time"
            value={formatTime(sessionTime)}
          />
          <StatCard 
            icon={<Award className="h-4 w-4" />}
            label="Emotions Tracked"
            value={emotionHistory.length.toString()}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Camera & Detection */}
          <div className="lg:col-span-2 space-y-6">
            <EmotionDetector 
              onEmotionDetected={handleEmotionDetected}
              currentEmotion={currentEmotion}
              confidence={confidence}
            />
            <EmotionHistory history={emotionHistory} />
          </div>

          {/* Right Column - Stats & Tips */}
          <div className="space-y-6">
            <EmotionStats history={emotionHistory} />
            <EmotionTips emotion={currentEmotion} />
          </div>
        </div>

        {/* Course Recommendations - Full Width */}
        <div className="mt-6">
          <CourseRecommendations emotion={currentEmotion} />
        </div>
      </main>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  accent = false 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="p-4 rounded-xl bg-card border border-border">
      <div className="flex items-center gap-2 text-muted-foreground mb-2">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={`text-xl font-bold ${accent ? "text-primary" : "text-foreground"}`}>
        {value}
      </p>
    </div>
  )
}
