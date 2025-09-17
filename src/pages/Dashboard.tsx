import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Brain, Target, Zap, MessageSquare, ArrowRight, TrendingUp, Clock, Award } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const completionPercentage = 45;

  const features = [
    {
      icon: Brain,
      title: "Skill DNA Analysis",
      description: "Upload your resume for AI analysis",
      status: "completed",
      link: "/skill-dna",
      gradient: "from-primary to-primary-glow"
    },
    {
      icon: Target,
      title: "FutureScape Explorer", 
      description: "Explore career paths and opportunities",
      status: "available",
      link: "/futurescape",
      gradient: "from-secondary to-secondary-glow"
    },
    {
      icon: Zap,
      title: "Skill Sprint Plans",
      description: "Get personalized learning recommendations",
      status: "locked",
      link: "/skill-sprint",
      gradient: "from-accent to-accent-glow"
    },
    {
      icon: MessageSquare,
      title: "AI Interview Prep",
      description: "Practice with AI-powered mock interviews",
      status: "available", 
      link: "/interview-prep",
      gradient: "from-purple-600 to-pink-600"
    }
  ];

  const recentActivity = [
    { action: "Completed Skill DNA Analysis", time: "2 hours ago", icon: Brain },
    { action: "Explored AI/ML Engineer path", time: "1 day ago", icon: Target },
    { action: "Practiced technical interview", time: "3 days ago", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome back, Priya!</h1>
              <p className="text-xl text-gray-200">Ready to accelerate your career journey?</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">{completionPercentage}%</div>
              <p className="text-sm text-gray-300">Profile Complete</p>
            </div>
          </div>
          
          <div className="mt-6">
            <Progress value={completionPercentage} className="h-3" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Features */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Your Career Toolkit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <Card key={index} className="group hover:shadow-card transition-smooth cursor-pointer bg-gradient-card border-0">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      {feature.status === "completed" && (
                        <Award className="w-5 h-5 text-accent" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {feature.description}
                    </CardDescription>
                    <Link to={feature.link}>
                      <Button 
                        variant={feature.status === "locked" ? "ghost" : "default"}
                        className="w-full"
                        disabled={feature.status === "locked"}
                      >
                        {feature.status === "completed" ? "View Results" : 
                         feature.status === "locked" ? "Coming Soon" : "Get Started"}
                        {feature.status !== "locked" && <ArrowRight className="ml-2 w-4 h-4" />}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <div className="text-2xl font-bold text-foreground">87%</div>
                  <div className="text-sm text-muted-foreground">Career Match Score</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <Brain className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-2xl font-bold text-foreground">12</div>
                  <div className="text-sm text-muted-foreground">Skills Identified</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <Target className="w-8 h-8 mx-auto mb-3 text-secondary" />
                  <div className="text-2xl font-bold text-foreground">5</div>
                  <div className="text-sm text-muted-foreground">Career Paths Found</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="bg-gradient-primary text-white border-0">
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-200 mb-4">
                  Complete your interview practice to unlock advanced career insights!
                </p>
                <Link to="/interview-prep">
                  <Button variant="secondary" className="w-full">
                    Start Interview Prep
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;