"use client"

import { useState } from "react"
import { Play, RotateCcw, CheckCircle, AlertCircle, Brain, BarChart3, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ModelTrainingProps {
  onTrainingComplete: () => void
}

interface TrainingStep {
  name: string
  description: string
  progress: number
  status: "pending" | "running" | "completed" | "error"
}

export function ModelTraining({ onTrainingComplete }: ModelTrainingProps) {
  const [isTraining, setIsTraining] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [overallProgress, setOverallProgress] = useState(0)
  const [trainingLogs, setTrainingLogs] = useState<string[]>([])

  const [steps, setSteps] = useState<TrainingStep[]>([
    {
      name: "Live Data Fetching",
      description: "Fetching anime dataset from Jikan API",
      progress: 0,
      status: "pending",
    },
    { name: "Text Processing", description: "TF-IDF vectorization of descriptions", progress: 0, status: "pending" },
    { name: "Feature Engineering", description: "Encoding genres, studios, and years", progress: 0, status: "pending" },
    {
      name: "Dimensionality Reduction",
      description: "SVD reduction to 128 components",
      progress: 0,
      status: "pending",
    },
    {
      name: "Neural Network Training",
      description: "Training autoencoder for embeddings",
      progress: 0,
      status: "pending",
    },
    {
      name: "Model Validation",
      description: "Generating embeddings and similarity matrix",
      progress: 0,
      status: "pending",
    },
  ])

  // Fix the async model training flow to properly handle API response
  const startTraining = async () => {
    setIsTraining(true)
    setCurrentStep(0)
    setOverallProgress(0)
    setTrainingLogs(["Starting model training with live data..."])

    try {
      console.log("[v0] Starting model training API call")

      // Make API call first and await response
      const response = await fetch("/api/model/train", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      // Start simulation only if API call was successful
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(i)

        setSteps((prev) =>
          prev.map((step, idx) =>
            idx === i ? { ...step, status: "running" } : step
          )
        )

        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise((resolve) => setTimeout(resolve, 300))

          setSteps((prev) =>
            prev.map((step, idx) =>
              idx === i ? { ...step, progress } : step
            )
          )

          setOverallProgress(((i * 100 + progress) / (steps.length * 100)) * 100)

          if (progress === 50) {
            setTrainingLogs((prev) => [...prev, `${steps[i].name}: ${steps[i].description}`])
          }
        }

        setSteps((prev) =>
          prev.map((step, idx) =>
            idx === i ? { ...step, status: "completed" } : step
          )
        )

        setTrainingLogs((prev) => [...prev, `✓ ${steps[i].name} completed`])
      }

      if (data.success) {
        setTrainingLogs((prev) => [
          ...prev,
          "Model training completed successfully!",
          `Model saved to: ${data.modelPath}`,
        ])
        onTrainingComplete()
        console.log("[v0] Model training completed successfully")
      } else {
        throw new Error(data.message || "Training failed")
      }
    } catch (error) {
      console.error("[v0] Model training error:", error)
      setTrainingLogs((prev) => [
        ...prev,
        `❌ Training failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      ])

      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === currentStep ? { ...step, status: "error" } : step
        )
      )
    } finally {
      setIsTraining(false)
    }
  }

  const resetTraining = () => {
    setIsTraining(false)
    setCurrentStep(0)
    setOverallProgress(0)
    setTrainingLogs([])
    setSteps((prev) => prev.map((step) => ({ ...step, progress: 0, status: "pending" as const })))
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">AI Model Training</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
          Train the content-based recommendation model using live anime data, TF-IDF, neural embeddings, and cosine
          similarity matching.
        </p>
      </div>

      <Tabs defaultValue="training" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="training">Training Process</TabsTrigger>
          <TabsTrigger value="architecture">Model Architecture</TabsTrigger>
        </TabsList>

        <TabsContent value="training" className="space-y-6">
          {/* Training Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Training Controls
              </CardTitle>
              <CardDescription>Start, pause, or reset the model training process with live data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Button onClick={startTraining} disabled={isTraining} className="flex-1">
                  {isTraining ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Training...
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Start Training
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={resetTraining} disabled={isTraining}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Progress</span>
                  <span>{Math.round(overallProgress)}%</span>
                </div>
                <Progress value={overallProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Training Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Training Steps</CardTitle>
              <CardDescription>Monitor the progress of each training phase</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {steps.map((step, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {step.status === "completed" && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {step.status === "running" && <div className="h-4 w-4 rounded-full bg-primary animate-pulse" />}
                      {step.status === "pending" && <div className="h-4 w-4 rounded-full bg-muted" />}
                      {step.status === "error" && <AlertCircle className="h-4 w-4 text-destructive" />}

                      <div>
                        <p className="font-medium">{step.name}</p>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    <Badge
                      variant={
                        step.status === "completed"
                          ? "default"
                          : step.status === "running"
                            ? "secondary"
                            : step.status === "error"
                              ? "destructive"
                              : "outline"
                      }
                    >
                      {step.status === "running" ? `${step.progress}%` : step.status}
                    </Badge>
                  </div>

                  {step.status === "running" && <Progress value={step.progress} className="h-1" />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Training Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Training Logs</CardTitle>
              <CardDescription>Real-time output from the training process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted rounded-lg p-4 h-48 overflow-y-auto font-mono text-sm">
                {trainingLogs.length === 0 ? (
                  <p className="text-muted-foreground">No logs yet. Start training to see output.</p>
                ) : (
                  trainingLogs.map((log, index) => (
                    <div key={index} className="mb-1">
                      <span className="text-muted-foreground">[{new Date().toLocaleTimeString()}]</span> {log}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Live Data Processing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium">Jikan API Integration</h4>
                    <p className="text-sm text-muted-foreground">Real-time anime data from MyAnimeList via Jikan API</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Description Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      TF-IDF vectorization (5000 features) → SVD reduction (128 components)
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Genre & Studio Encoding</h4>
                    <p className="text-sm text-muted-foreground">One-hot encoding of live metadata</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Neural Architecture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium">Autoencoder Structure</h4>
                    <p className="text-sm text-muted-foreground">
                      Input → 256 → 128 → 64 (bottleneck) → 128 → 256 → Output
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Training Config</h4>
                    <p className="text-sm text-muted-foreground">Adam optimizer, MSE loss, early stopping, 30 epochs</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Feature Weights</h4>
                    <p className="text-sm text-muted-foreground">
                      Description: 2.0, Genre: 3.0, Studio: 1.0, Year: 0.5
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
