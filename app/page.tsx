"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Brain, Sparkles, Eye, Heart, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl bg-primary/20 backdrop-blur-sm">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <span className="text-2xl font-semibold tracking-tight text-foreground">EALA</span>
          </div>
          
          <h1 className="text-4xl xl:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Understand emotions in real-time
          </h1>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-md leading-relaxed">
            AI-powered facial recognition that helps you develop emotional intelligence through real-time feedback and learning.
          </p>
          
          <div className="space-y-6">
            <FeatureItem 
              icon={<Eye className="h-5 w-5" />}
              title="Real-time Detection"
              description="Instant emotion recognition using advanced AI"
            />
            <FeatureItem 
              icon={<Heart className="h-5 w-5" />}
              title="7 Core Emotions"
              description="Happy, sad, angry, surprised, fearful, disgusted, neutral"
            />
            <FeatureItem 
              icon={<Sparkles className="h-5 w-5" />}
              title="Learning Insights"
              description="Track and understand your emotional patterns"
            />
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>
      
      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl bg-primary/20">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <span className="text-2xl font-semibold tracking-tight text-foreground">EALA</span>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p className="text-muted-foreground">Enter any details to continue to the dashboard</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-card border-border focus:border-primary focus:ring-primary"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-card border-border focus:border-primary focus:ring-primary"
                />
              </div>
            </div>
            
            <Link href="/dashboard" className="block">
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base gap-2">
                Continue to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </form>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">or</span>
            </div>
          </div>
          
          <Link href="/dashboard">
            <Button variant="outline" className="w-full h-12 border-border hover:bg-card hover:border-primary/50 font-medium">
              Continue as Guest
            </Button>
          </Link>
          
          <p className="text-center text-sm text-muted-foreground">
            No account needed - this is a demo application
          </p>
        </div>
      </div>
    </div>
  )
}

function FeatureItem({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode
  title: string
  description: string 
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-2 rounded-lg bg-card/50 border border-border/50 text-primary">
        {icon}
      </div>
      <div>
        <h3 className="font-medium text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
