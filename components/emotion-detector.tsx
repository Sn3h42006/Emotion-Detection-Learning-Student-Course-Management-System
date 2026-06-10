"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { Camera, CameraOff, RefreshCw, Loader2, AlertCircle, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Emotion } from "@/app/dashboard/page"

interface EmotionDetectorProps {
  onEmotionDetected: (emotion: Emotion, confidence: number) => void
  currentEmotion: Emotion
  confidence: number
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
  happy: "bg-amber-400",
  sad: "bg-blue-500",
  angry: "bg-red-500",
  surprised: "bg-orange-400",
  fearful: "bg-purple-500",
  disgusted: "bg-green-600",
  neutral: "bg-slate-400",
}

const allEmotions: Emotion[] = ["happy", "sad", "angry", "surprised", "fearful", "disgusted", "neutral"]

export function EmotionDetector({ onEmotionDetected, currentEmotion, confidence }: EmotionDetectorProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [permissionDenied, setPermissionDenied] = useState(false)
  const [demoMode, setDemoMode] = useState(false)
  const [demoRunning, setDemoRunning] = useState(false)
  const streamRef = useRef<MediaStream | null>(null)
  const animationRef = useRef<number | null>(null)
  const demoIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const faceapiRef = useRef<typeof import("face-api.js") | null>(null)

  // Load face-api models
  useEffect(() => {
    const loadModels = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const faceapi = await import("face-api.js")
        faceapiRef.current = faceapi
        
        const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models"
        
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ])
        
        setModelsLoaded(true)
        setIsLoading(false)
      } catch (err) {
        console.error("Error loading face-api models:", err)
        setError("Failed to load AI models. You can use Demo Mode to explore the app.")
        setIsLoading(false)
        // Don't auto-enable demo mode - let user choose
      }
    }

    loadModels()
  }, [])

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      setPermissionDenied(false)
      setDemoMode(false)
      
      // Check if getUserMedia is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Camera not supported in this browser. Try Demo Mode instead.")
        setDemoMode(true)
        return
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        }
      })
      
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await new Promise<void>((resolve) => {
          if (videoRef.current) {
            videoRef.current.onloadedmetadata = () => {
              videoRef.current?.play()
              resolve()
            }
          }
        })
        setIsStreaming(true)
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown error")
      console.error("Camera error:", error.name, error.message)
      
      if (error.name === "NotAllowedError") {
        setPermissionDenied(true)
        setError("Camera access denied. Please allow camera access or try Demo Mode.")
      } else if (error.name === "NotReadableError") {
        setError("Camera is busy or unavailable. Try closing other apps or use Demo Mode.")
      } else if (error.name === "NotFoundError") {
        setError("No camera detected. Please connect a webcam or use Demo Mode.")
      } else if (error.name === "OverconstrainedError") {
        setError("Camera constraints not supported. Trying Demo Mode.")
      } else {
        setError("Could not access camera. Please try Demo Mode instead.")
      }
      setDemoMode(true)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = null
    }
    setIsStreaming(false)
  }, [])

  // Demo mode - simulates emotion detection
  const startDemo = useCallback(() => {
    setDemoRunning(true)
    setError(null)
    
    const simulateEmotion = () => {
      const randomIndex = Math.floor(Math.random() * allEmotions.length)
      const emotion = allEmotions[randomIndex]
      const conf = 0.6 + Math.random() * 0.35 // 60-95% confidence
      onEmotionDetected(emotion, conf)
    }
    
    simulateEmotion() // Initial detection
    demoIntervalRef.current = setInterval(simulateEmotion, 2000)
  }, [onEmotionDetected])

  const stopDemo = useCallback(() => {
    if (demoIntervalRef.current) {
      clearInterval(demoIntervalRef.current)
      demoIntervalRef.current = null
    }
    setDemoRunning(false)
  }, [])

  // Detect emotions in real-time
  useEffect(() => {
    if (!isStreaming || !modelsLoaded || !videoRef.current || !canvasRef.current || !faceapiRef.current) return

    const faceapi = faceapiRef.current
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let isRunning = true

    const detectEmotions = async () => {
      if (!isRunning || !video || video.paused || video.ended || video.readyState < 2) {
        if (isRunning) {
          animationRef.current = requestAnimationFrame(detectEmotions)
        }
        return
      }

      try {
        const detections = await faceapi
          .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 }))
          .withFaceExpressions()

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        if (detections.length > 0) {
          const detection = detections[0]
          const expressions = detection.expressions

          // Find the emotion with highest confidence
          const emotions = Object.entries(expressions) as [Emotion, number][]
          const sortedEmotions = emotions.sort((a, b) => b[1] - a[1])
          const [topEmotion, topConfidence] = sortedEmotions[0]

          onEmotionDetected(topEmotion as Emotion, topConfidence)

          // Draw face detection box
          const { x, y, width, height } = detection.detection.box
          const scaleX = canvas.width / video.videoWidth
          const scaleY = canvas.height / video.videoHeight
          
          ctx.strokeStyle = "#22c55e"
          ctx.lineWidth = 3
          ctx.strokeRect(x * scaleX, y * scaleY, width * scaleX, height * scaleY)

          // Draw emotion label with background
          const label = `${topEmotion} (${Math.round(topConfidence * 100)}%)`
          ctx.font = "bold 14px system-ui, sans-serif"
          const textWidth = ctx.measureText(label).width
          
          ctx.fillStyle = "rgba(34, 197, 94, 0.9)"
          ctx.fillRect(x * scaleX, y * scaleY - 28, textWidth + 12, 24)
          
          ctx.fillStyle = "#ffffff"
          ctx.fillText(label, x * scaleX + 6, y * scaleY - 10)
        }
      } catch (err) {
        // Silent fail for individual frame errors
      }

      if (isRunning) {
        animationRef.current = requestAnimationFrame(detectEmotions)
      }
    }

    // Wait a bit for video to stabilize
    const startTimeout = setTimeout(() => {
      detectEmotions()
    }, 500)

    return () => {
      isRunning = false
      clearTimeout(startTimeout)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isStreaming, modelsLoaded, onEmotionDetected])

  // Don't auto-start camera - let user grant permission explicitly
  // This prevents automatic permission denials

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera()
      stopDemo()
    }
  }, [stopCamera, stopDemo])

  return (
    <div className="rounded-2xl bg-card border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isStreaming || demoRunning ? "bg-primary/20" : "bg-muted"}`}>
            {isStreaming || demoRunning ? (
              <Camera className="h-5 w-5 text-primary" />
            ) : (
              <CameraOff className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Live Emotion Detection</h2>
            <p className="text-xs text-muted-foreground">
              {isLoading 
                ? "Loading AI models..." 
                : demoRunning 
                  ? "Demo Mode - simulating emotions" 
                  : isStreaming 
                    ? "Camera active - detecting emotions" 
                    : "Ready to start - click button to begin"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {demoMode && !isStreaming && (
            <Button
              variant={demoRunning ? "default" : "outline"}
              size="sm"
              onClick={demoRunning ? stopDemo : startDemo}
              className="gap-2"
            >
              {demoRunning ? (
                <>
                  <Pause className="h-4 w-4" />
                  Stop Demo
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Demo Mode
                </>
              )}
            </Button>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={isStreaming ? stopCamera : startCamera}
            disabled={isLoading}
            className="gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : isStreaming ? (
              <>
                <CameraOff className="h-4 w-4" />
                Stop
              </>
            ) : (
              <>
                <Camera className="h-4 w-4" />
                Start Camera
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="relative aspect-video bg-muted">
        {error && !demoRunning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-muted">
            <AlertCircle className="h-12 w-12 text-amber-500 mb-4" />
            <p className="text-foreground font-medium mb-2">Camera Unavailable</p>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">{error}</p>
            <div className="flex gap-3">
              <Button onClick={startCamera} variant="outline" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Retry Camera
              </Button>
              <Button onClick={startDemo} className="gap-2">
                <Play className="h-4 w-4" />
                Try Demo Mode
              </Button>
            </div>
          </div>
        )}

        {isLoading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-muted">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-foreground font-medium">Loading AI Models</p>
            <p className="text-sm text-muted-foreground">This may take a moment...</p>
          </div>
        )}

        {/* Demo Mode Display */}
        {demoRunning && !isStreaming && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-gradient-to-br from-primary/5 via-muted to-accent/5">
            <div className="text-8xl mb-4 animate-bounce">{emotionEmojis[currentEmotion]}</div>
            <p className="text-foreground font-semibold text-xl capitalize">{currentEmotion}</p>
            <p className="text-muted-foreground text-sm">{Math.round(confidence * 100)}% confidence</p>
            <p className="text-xs text-muted-foreground mt-4">Demo Mode - Emotions change every 2 seconds</p>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${!isStreaming ? "hidden" : ""}`}
          style={{ transform: "scaleX(-1)" }}
        />
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          className={`absolute inset-0 w-full h-full pointer-events-none ${!isStreaming ? "hidden" : ""}`}
          style={{ transform: "scaleX(-1)" }}
        />

        {/* Current Emotion Overlay */}
        {isStreaming && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-3 bg-background/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-border">
              <span className="text-4xl">{emotionEmojis[currentEmotion]}</span>
              <div>
                <p className="font-bold text-foreground text-lg capitalize">{currentEmotion}</p>
                <p className="text-sm text-muted-foreground">{Math.round(confidence * 100)}% confident</p>
              </div>
            </div>
            
            <div className={`w-4 h-4 rounded-full animate-pulse ${emotionColors[currentEmotion]}`} />
          </div>
        )}
      </div>

      {/* Emotion Bar */}
      {(isStreaming || demoRunning) && (
        <div className="p-4 border-t border-border">
          <div className="grid grid-cols-7 gap-2">
            {(Object.keys(emotionEmojis) as Emotion[]).map((emotion) => (
              <div
                key={emotion}
                className={`flex flex-col items-center p-2 rounded-lg transition-all ${
                  currentEmotion === emotion
                    ? "bg-primary/20 ring-2 ring-primary"
                    : "bg-muted/50"
                }`}
              >
                <span className="text-2xl mb-1">{emotionEmojis[emotion]}</span>
                <span className="text-xs text-muted-foreground capitalize">{emotion.slice(0, 3)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
