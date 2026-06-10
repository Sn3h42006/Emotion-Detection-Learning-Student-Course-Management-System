"use client"

import { GraduationCap, Clock, Star, ExternalLink, BookOpen, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Emotion } from "@/app/dashboard/page"

interface CourseRecommendationsProps {
  emotion: Emotion
}

interface Course {
  title: string
  description: string
  duration: string
  level: string
  rating: number
  category: string
  link?: string
}

const emotionCourses: Record<Emotion, Course[]> = {
  happy: [
    {
      title: "Positive Psychology: The Science of Happiness",
      description: "Learn to sustain and share your positive emotions with scientifically-backed techniques.",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.8,
      category: "Psychology",
    },
    {
      title: "Leadership Through Positive Influence",
      description: "Channel your positive energy into effective leadership and team motivation.",
      duration: "6 weeks",
      level: "Intermediate",
      rating: 4.7,
      category: "Leadership",
    },
    {
      title: "Creative Expression & Joy",
      description: "Use your happy state to unlock creativity and artistic expression.",
      duration: "3 weeks",
      level: "All Levels",
      rating: 4.9,
      category: "Creativity",
    },
  ],
  sad: [
    {
      title: "Building Emotional Resilience",
      description: "Develop coping strategies and build mental strength during difficult times.",
      duration: "8 weeks",
      level: "Beginner",
      rating: 4.9,
      category: "Mental Health",
    },
    {
      title: "Mindfulness for Emotional Healing",
      description: "Practice mindfulness techniques to process and transform sadness.",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.8,
      category: "Mindfulness",
    },
    {
      title: "Self-Compassion & Inner Kindness",
      description: "Learn to treat yourself with kindness and understanding during tough moments.",
      duration: "5 weeks",
      level: "Beginner",
      rating: 4.7,
      category: "Self-Care",
    },
  ],
  angry: [
    {
      title: "Anger Management Masterclass",
      description: "Transform anger into productive energy with proven techniques.",
      duration: "6 weeks",
      level: "Beginner",
      rating: 4.8,
      category: "Emotional Intelligence",
    },
    {
      title: "Assertive Communication Skills",
      description: "Express your needs clearly without aggression or passive behavior.",
      duration: "4 weeks",
      level: "Intermediate",
      rating: 4.6,
      category: "Communication",
    },
    {
      title: "Conflict Resolution Strategies",
      description: "Turn conflicts into opportunities for growth and understanding.",
      duration: "5 weeks",
      level: "Intermediate",
      rating: 4.7,
      category: "Relationships",
    },
  ],
  surprised: [
    {
      title: "Embracing Change & Uncertainty",
      description: "Build adaptability and thrive in unexpected situations.",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.7,
      category: "Personal Growth",
    },
    {
      title: "Quick Decision Making Under Pressure",
      description: "Make confident decisions even when caught off guard.",
      duration: "3 weeks",
      level: "Intermediate",
      rating: 4.5,
      category: "Decision Making",
    },
    {
      title: "Curiosity & Lifelong Learning",
      description: "Harness surprise as fuel for continuous learning and discovery.",
      duration: "6 weeks",
      level: "All Levels",
      rating: 4.8,
      category: "Learning",
    },
  ],
  fearful: [
    {
      title: "Overcoming Anxiety & Fear",
      description: "Science-based approaches to managing fear and anxiety effectively.",
      duration: "8 weeks",
      level: "Beginner",
      rating: 4.9,
      category: "Mental Health",
    },
    {
      title: "Building Courage Step by Step",
      description: "Gradually expand your comfort zone and build lasting courage.",
      duration: "6 weeks",
      level: "Beginner",
      rating: 4.8,
      category: "Personal Growth",
    },
    {
      title: "Stress Management Fundamentals",
      description: "Learn practical techniques to reduce stress and calm your nervous system.",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.7,
      category: "Wellness",
    },
  ],
  disgusted: [
    {
      title: "Setting Healthy Boundaries",
      description: "Learn to protect your values while maintaining positive relationships.",
      duration: "5 weeks",
      level: "Intermediate",
      rating: 4.8,
      category: "Relationships",
    },
    {
      title: "Values Clarification Workshop",
      description: "Understand and honor your core values in daily life.",
      duration: "3 weeks",
      level: "Beginner",
      rating: 4.6,
      category: "Self-Discovery",
    },
    {
      title: "Emotional Detachment Techniques",
      description: "Maintain objectivity while processing strong negative reactions.",
      duration: "4 weeks",
      level: "Intermediate",
      rating: 4.5,
      category: "Emotional Intelligence",
    },
  ],
  neutral: [
    {
      title: "Emotional Intelligence Fundamentals",
      description: "Build a strong foundation in understanding and managing emotions.",
      duration: "8 weeks",
      level: "Beginner",
      rating: 4.9,
      category: "EQ",
    },
    {
      title: "Deep Focus & Productivity",
      description: "Use your calm state to achieve deep work and maximum productivity.",
      duration: "4 weeks",
      level: "Intermediate",
      rating: 4.7,
      category: "Productivity",
    },
    {
      title: "Meditation & Mindfulness Basics",
      description: "Establish a meditation practice to maintain emotional balance.",
      duration: "6 weeks",
      level: "Beginner",
      rating: 4.8,
      category: "Mindfulness",
    },
  ],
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

export function CourseRecommendations({ emotion }: CourseRecommendationsProps) {
  const courses = emotionCourses[emotion]

  return (
    <div className="rounded-2xl bg-card border border-border overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <GraduationCap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Recommended Courses</h2>
            <p className="text-xs text-muted-foreground">Personalized for your current emotional state</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Current emotion indicator */}
        <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-muted/50">
          <span className="text-2xl">{emotionEmojis[emotion]}</span>
          <div>
            <p className="text-sm font-medium text-foreground">
              Based on your <span className="text-primary capitalize">{emotion}</span> state
            </p>
            <p className="text-xs text-muted-foreground">Courses selected to support your emotional journey</p>
          </div>
          <Sparkles className="h-4 w-4 text-primary ml-auto" />
        </div>

        {/* Course list */}
        <div className="space-y-3">
          {courses.map((course, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-border bg-background hover:border-primary/50 transition-colors group"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors text-sm leading-tight">
                  {course.title}
                </h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary shrink-0 ml-2">
                  {course.category}
                </span>
              </div>
              
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                {course.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    {course.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    {course.rating}
                  </span>
                </div>
                
                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-primary hover:text-primary">
                  Enroll
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
        <Button variant="outline" className="w-full mt-4 gap-2">
          <GraduationCap className="h-4 w-4" />
          Browse All Courses
        </Button>
      </div>
    </div>
  )
}
