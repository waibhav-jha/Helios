import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Map, TrendingUp, AlertTriangle, Star, ArrowRight, Zap, Target, Brain } from "lucide-react";

const FutureScapePage = () => {
  const [selectedPath, setSelectedPath] = useState("ai-ml-engineer");

  const careerPaths = {
    "ai-ml-engineer": {
      title: "AI/ML Engineer",
      description: "Design and deploy machine learning systems and algorithms",
      demandGrowth: 85,
      averageSalary: "₹15-35 LPA",
      emergingSkills: [
        { name: "MLOps", demand: 95, isNew: true },
        { name: "LLM Fine-tuning", demand: 88, isNew: true },
        { name: "Edge AI", demand: 82, isNew: true },
        { name: "Responsible AI", demand: 75, isNew: true },
      ],
      futureRoles: [
        { name: "Lead MLOps Engineer", timeline: "2-3 years", probability: 78 },
        { name: "AI Product Manager", timeline: "3-5 years", probability: 65 },
      ],
      obsolescenceAlerts: [
        { skill: "Traditional ETL", risk: "Medium", reason: "Being replaced by real-time ML pipelines" }
      ]
    },
    "data-scientist": {
      title: "Data Scientist",
      description: "Extract insights from data to drive business decisions",
      demandGrowth: 72,
      averageSalary: "₹12-28 LPA",
      emergingSkills: [
        { name: "Causal Inference", demand: 89, isNew: true },
        { name: "MLOps", demand: 85, isNew: false },
        { name: "Real-time Analytics", demand: 78, isNew: true },
        { name: "AutoML", demand: 72, isNew: false },
      ],
      futureRoles: [
        { name: "Principal Data Scientist", timeline: "3-4 years", probability: 82 },
        { name: "Head of Analytics", timeline: "5-7 years", probability: 58 },
      ],
      obsolescenceAlerts: [
        { skill: "Manual Feature Engineering", risk: "High", reason: "AutoML tools becoming standard" }
      ]
    },
    "full-stack-dev": {
      title: "Full Stack Developer",
      description: "Build end-to-end web applications and systems",
      demandGrowth: 68,
      averageSalary: "₹8-25 LPA",
      emergingSkills: [
        { name: "AI Integration", demand: 92, isNew: true },
        { name: "Edge Computing", demand: 78, isNew: true },
        { name: "Serverless Architecture", demand: 85, isNew: false },
        { name: "WebAssembly", demand: 65, isNew: true },
      ],
      futureRoles: [
        { name: "AI-Enhanced Developer", timeline: "1-2 years", probability: 85 },
        { name: "Technical Architect", timeline: "4-6 years", probability: 70 },
      ],
      obsolescenceAlerts: [
        { skill: "jQuery", risk: "High", reason: "Modern frameworks have made jQuery obsolete" }
      ]
    }
  };

  const currentPath = careerPaths[selectedPath];

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">FutureScape Career Explorer</h1>
          <p className="text-xl text-muted-foreground">
            Explore AI-predicted career trajectories and emerging skill demands
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Career Path Selector */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Career Paths</h2>
            {Object.entries(careerPaths).map(([key, path]) => (
              <Card 
                key={key}
                className={`cursor-pointer transition-smooth hover:shadow-card ${
                  selectedPath === key ? 'bg-gradient-primary text-white' : 'bg-gradient-card'
                }`}
                onClick={() => setSelectedPath(key)}
              >
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-1">{path.title}</h3>
                  <p className={`text-sm ${selectedPath === key ? 'text-gray-200' : 'text-muted-foreground'}`}>
                    {path.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">+{path.demandGrowth}% growth</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Path Overview */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Map className="w-6 h-6 text-primary" />
                      {currentPath.title}
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                      {currentPath.description}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-accent">{currentPath.averageSalary}</div>
                    <div className="text-sm text-muted-foreground">Average Salary</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      Market Demand Growth
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Next 5 Years</span>
                        <span className="font-medium">+{currentPath.demandGrowth}%</span>
                      </div>
                      <Progress value={currentPath.demandGrowth} className="h-3" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary" />
                      Career Match Score
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Based on Your Skills</span>
                        <span className="font-medium">87%</span>
                      </div>
                      <Progress value={87} className="h-3" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emerging Skills */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent" />
                  Emerging Skills in High Demand
                </CardTitle>
                <CardDescription>
                  AI-predicted skills that will be crucial for this career path
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentPath.emergingSkills.map((skill, index) => (
                    <Card key={index} className="bg-background border">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{skill.name}</h4>
                          {skill.isNew && <Badge className="bg-accent text-white">New</Badge>}
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Market Demand</span>
                            <span className="font-medium">{skill.demand}%</span>
                          </div>
                          <Progress value={skill.demand} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Future Roles */}
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-secondary" />
                    Predicted Future Roles
                  </CardTitle>
                  <CardDescription>
                    Potential career advancement based on industry trends
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentPath.futureRoles.map((role, index) => (
                    <div key={index} className="p-4 bg-background rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{role.name}</h4>
                        <Badge variant="secondary">{role.probability}% likely</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Timeline: {role.timeline}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Obsolescence Alerts */}
              <Card className="bg-gradient-card border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    Skill Obsolescence Alert
                  </CardTitle>
                  <CardDescription>
                    Skills that may become less relevant
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentPath.obsolescenceAlerts.map((alert, index) => (
                    <div key={index} className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{alert.skill}</h4>
                        <Badge variant="destructive">{alert.risk} Risk</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.reason}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="flex-1">
                <Brain className="w-4 h-4 mr-2" />
                Generate Skill Sprint Plan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                <Target className="w-4 h-4 mr-2" />
                Practice Interview for this Role
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureScapePage;