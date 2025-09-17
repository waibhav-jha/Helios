"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Upload, Brain, FileText, CheckCircle, Star, Code, MessageSquare } from "lucide-react";

const SkillDNAPage = () => {
  const [uploadStep, setUploadStep] = useState(0); // 0: upload, 1: analyzing, 2: results
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);

  const analysisProgress = [
    { step: "Extracting text from resume", completed: uploadStep >= 1 },
    { step: "Identifying technical skills", completed: uploadStep >= 1 },
    { step: "Analyzing project descriptions", completed: uploadStep >= 1 },
    { step: "Inferring learning patterns", completed: uploadStep >= 2 },
    { step: "Generating skill profile", completed: uploadStep >= 2 },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploadStep(1); // show analyzing

    const formData = new FormData();
    formData.append("resume", file);

    try {
      // 1. Extract raw resume text
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const { text } = await res.json();

      // 2. Send to Gemini-powered analysis endpoint
      const analyzeRes = await fetch("/api/profile/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: text }),
      });

      const data = await analyzeRes.json();
      setAnalysis(data); // expected structured JSON (skills, soft skills, learning style)
      setUploadStep(2);
    } catch (err) {
      console.error("Upload/analysis failed", err);
    }
  };

  if (uploadStep === 0) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Skill DNA Analysis</h1>
            <p className="text-xl text-muted-foreground">
              Upload your resume to discover your unique skill profile and learning style
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-card">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl">Upload Your Resume</CardTitle>
              <CardDescription>
                Our AI will analyze your experience, skills, and projects to create your personalized Skill DNA
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6 text-center">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-12 cursor-pointer hover:border-primary/50 transition-smooth block"
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Drop your resume here</h3>
                <p className="text-muted-foreground mb-4">or click to browse files</p>
                <p className="text-sm text-muted-foreground">Supports PDF, DOC, DOCX formats</p>
              </label>

              <Button
                className="mt-4"
                onClick={handleUpload}
                variant="hero"
                disabled={!file}
              >
                <Upload className="w-4 h-4 mr-2" />
                {file ? "Upload & Analyze Resume" : "Choose a File First"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (uploadStep === 1) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Analyzing Your Resume</h1>
            <p className="text-xl text-muted-foreground">
              Our AI is processing your document to extract valuable insights
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-card">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 animate-glow">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl">Processing Your Skill DNA...</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4">
                {analysisProgress.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle
                      className={`w-5 h-5 ${item.completed ? "text-accent" : "text-muted-foreground"}`}
                    />
                    <span className={item.completed ? "text-foreground" : "text-muted-foreground"}>
                      {item.step}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="animate-float">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-primary" />
                </div>
                <p className="text-muted-foreground">
                  This may take a few moments while we build your comprehensive skill profile...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Default analysis fallback (if backend doesn't return structured JSON)
  const skills = analysis || {
    technical: [
      { name: "Python", level: 85, category: "Programming" },
      { name: "SQL", level: 78, category: "Database" },
      { name: "React", level: 72, category: "Frontend" },
    ],
    soft: [
      { name: "Problem Solving", level: 90 },
      { name: "Team Collaboration", level: 80 },
    ],
    learningStyle: {
      primary: "Project-Based Learning",
      traits: ["Hands-on experimentation", "Visual learner", "Peer collaboration"],
      recommendation: "You learn best through practical projects and collaborative environments.",
    },
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Your Skill DNA Profile</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive analysis of your skills, experience, and learning style
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Technical Skills
                </CardTitle>
                <CardDescription>
                  AI-identified technical competencies from your experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.technical.map((skill: any, index: number) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{skill.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {skill.category}
                        </Badge>
                      </div>
                      <span className="text-sm font-medium">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Soft Skills & Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.soft.map((skill: any, index: number) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm font-medium">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Learning Style */}
          <div className="space-y-6">
            <Card className="bg-gradient-primary text-white border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Learning Style
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <h4 className="font-semibold text-lg mb-2">{skills.learningStyle.primary}</h4>
                <p className="text-gray-200 text-sm mb-4">{skills.learningStyle.recommendation}</p>
                <h5 className="font-medium mb-2">Key Traits:</h5>
                {skills.learningStyle.traits.map((trait: string, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Star className="w-3 h-3" />
                    <span className="text-sm text-gray-200">{trait}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDNAPage;
