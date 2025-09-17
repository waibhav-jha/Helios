import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Mic, MicOff, Play, Pause, RotateCcw, MessageSquare, Brain, Star } from "lucide-react";

const InterviewPrepPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentStep, setCurrentStep] = useState(0); // 0: intro, 1: question, 2: recording, 3: feedback, 4: follow-up
  const [sessionProgress, setSessionProgress] = useState(25);

  const interviewSession = {
    role: "AI/ML Engineer",
    difficulty: "Intermediate",
    questions: [
      {
        id: 1,
        question: "Tell me about a challenging machine learning project you've worked on. What obstacles did you face and how did you overcome them?",
        type: "Behavioral",
        duration: "3-4 minutes",
        feedback: {
          strengths: [
            "Clear project description and context",
            "Good explanation of technical challenges",
            "Demonstrated problem-solving approach"
          ],
          improvements: [
            "Could provide more specific metrics or outcomes",
            "Structure answer using STAR method",
            "Include team collaboration aspects"
          ],
          score: 7.5,
          followUp: "You mentioned data quality issues. Can you walk me through your specific data validation process and how you automated it?"
        }
      }
    ]
  };

  const currentQuestion = interviewSession.questions[0];

  const toggleRecording = () => {
    if (!isRecording) {
      setCurrentStep(2);
      setIsRecording(true);
      // Simulate recording for 30 seconds then move to feedback
      setTimeout(() => {
        setIsRecording(false);
        setCurrentStep(3);
        setSessionProgress(60);
      }, 5000);
    } else {
      setIsRecording(false);
      setCurrentStep(3);
      setSessionProgress(60);
    }
  };

  const proceedToFollowUp = () => {
    setCurrentStep(4);
    setSessionProgress(85);
  };

  if (currentStep === 0) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">AI Interview Co-Pilot</h1>
            <p className="text-xl text-muted-foreground">
              Practice with our AI interviewer and get real-time feedback
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-card">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl">Ready to Start Your Mock Interview?</CardTitle>
              <CardDescription>
                Tailored for {interviewSession.role} • {interviewSession.difficulty} Level
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <Brain className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <h4 className="font-semibold">AI Analysis</h4>
                  <p className="text-sm text-muted-foreground">Real-time content and delivery feedback</p>
                </div>
                <div className="text-center p-4">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <h4 className="font-semibold">Dynamic Questions</h4>
                  <p className="text-sm text-muted-foreground">Follow-up questions based on your answers</p>
                </div>
                <div className="text-center p-4">
                  <Star className="w-8 h-8 mx-auto mb-2 text-secondary" />
                  <h4 className="font-semibold">Personalized Tips</h4>
                  <p className="text-sm text-muted-foreground">Actionable improvement suggestions</p>
                </div>
              </div>

              <div className="bg-primary/5 p-6 rounded-lg border">
                <h3 className="font-semibold mb-3">Interview Format:</h3>
                <ul className="space-y-2 text-sm">
                  <li>• 3-4 behavioral and technical questions</li>
                  <li>• Voice recording with AI transcription</li>
                  <li>• Immediate feedback after each answer</li>
                  <li>• Dynamic follow-up questions</li>
                  <li>• Total duration: ~20-25 minutes</li>
                </ul>
              </div>

              <div className="text-center">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => setCurrentStep(1)}
                  className="px-8"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Interview
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Mock Interview Session</h1>
            <Badge className="bg-accent text-white">
              Question 1 of 4
            </Badge>
          </div>
          <Progress value={sessionProgress} className="h-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Interview Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Question Card */}
            {(currentStep === 1 || currentStep === 2) && (
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      Interview Question
                    </CardTitle>
                    <Badge variant="secondary">{currentQuestion.type}</Badge>
                  </div>
                  <CardDescription>
                    Recommended duration: {currentQuestion.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-6 bg-primary/5 rounded-lg border-l-4 border-primary">
                    <p className="text-lg leading-relaxed">{currentQuestion.question}</p>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <div className="mb-4">
                      <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center transition-all ${
                        isRecording ? 'bg-destructive animate-pulse' : 'bg-accent'
                      }`}>
                        {isRecording ? (
                          <MicOff className="w-8 h-8 text-white" />
                        ) : (
                          <Mic className="w-8 h-8 text-white" />
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {isRecording ? (
                        <div>
                          <p className="text-lg font-medium text-destructive mb-2">Recording...</p>
                          <p className="text-sm text-muted-foreground">Speak clearly and take your time</p>
                        </div>
                      ) : (
                        <p className="text-muted-foreground">Click the button below when you're ready to record your answer</p>
                      )}
                      
                      <Button 
                        variant={isRecording ? "destructive" : "hero"}
                        size="lg"
                        onClick={toggleRecording}
                        disabled={currentStep === 2 && isRecording}
                      >
                        {isRecording ? (
                          <>
                            <MicOff className="w-4 h-4 mr-2" />
                            Stop Recording
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 mr-2" />
                            Start Recording
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Feedback Card */}
            {currentStep === 3 && (
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-accent" />
                    AI Feedback & Analysis
                  </CardTitle>
                  <CardDescription>
                    Comprehensive analysis of your response
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Score */}
                  <div className="text-center p-6 bg-accent/10 rounded-lg">
                    <div className="text-4xl font-bold text-accent mb-2">
                      {currentQuestion.feedback.score}/10
                    </div>
                    <p className="text-muted-foreground">Overall Response Score</p>
                  </div>

                  {/* Strengths */}
                  <div>
                    <h4 className="font-semibold mb-3 text-accent">✓ Strengths</h4>
                    <ul className="space-y-2">
                      {currentQuestion.feedback.strengths.map((strength, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                          <span className="text-sm">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div>
                    <h4 className="font-semibold mb-3 text-orange-600">⚡ Areas for Improvement</h4>
                    <ul className="space-y-2">
                      {currentQuestion.feedback.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                          <span className="text-sm">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    variant="hero" 
                    className="w-full"
                    onClick={proceedToFollowUp}
                  >
                    Continue to Follow-up Question
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Follow-up Question */}
            {currentStep === 4 && (
              <Card className="bg-gradient-primary text-white border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Dynamic Follow-up Question
                  </CardTitle>
                  <CardDescription className="text-gray-200">
                    AI-generated based on your previous answer
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-6 bg-white/10 rounded-lg">
                    <p className="text-lg leading-relaxed">{currentQuestion.feedback.followUp}</p>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button variant="secondary" size="lg">
                      <Mic className="w-4 h-4 mr-2" />
                      Record Follow-up Answer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Session Info */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">Session Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Role:</span>
                  <span className="font-medium">{interviewSession.role}</span>
                </div>
                <div className="flex justify-between">
                  <span>Difficulty:</span>
                  <Badge variant="secondary" className="text-xs">{interviewSession.difficulty}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Progress:</span>
                  <span className="font-medium">{sessionProgress}%</span>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="bg-gradient-accent text-white border-0">
              <CardHeader>
                <CardTitle className="text-lg">💡 Live Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="p-3 bg-white/10 rounded-lg">
                  <p className="font-medium mb-1">Structure Your Answer</p>
                  <p className="text-gray-200">Use the STAR method: Situation, Task, Action, Result</p>
                </div>
                <div className="p-3 bg-white/10 rounded-lg">
                  <p className="font-medium mb-1">Be Specific</p>
                  <p className="text-gray-200">Include metrics, tools, and concrete outcomes</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Restart Question
                </Button>
                <Button variant="ghost" size="sm" className="w-full">
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Session
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepPage;