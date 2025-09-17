import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Brain, Map, Zap, MessageSquare, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const journeySteps = [
  {
    icon: Upload,
    title: "Upload Resume",
    description: "Start by uploading your resume or pasting your experience",
    color: "bg-blue-500"
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our AI analyzes your skills, experience, and learning patterns",
    color: "bg-purple-500"
  },
  {
    icon: Map,
    title: "Explore Paths",
    description: "Discover career trajectories and future opportunities",
    color: "bg-green-500"
  },
  {
    icon: Zap,
    title: "Skill Gaps",
    description: "Identify gaps and get personalized learning recommendations",
    color: "bg-orange-500"
  },
  {
    icon: MessageSquare,
    title: "Practice Interviews",
    description: "Prepare with AI-powered mock interviews and feedback",
    color: "bg-red-500"
  }
];

const UserJourneySection = () => {
  return (
    <section id="how-it-works" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Journey to Success
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Follow Priya's story: From uncertain CS student to confident AI/ML engineer
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Journey Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-primary hidden md:block"></div>
          
          {journeySteps.map((step, index) => (
            <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              {/* Step Card */}
              <div className="w-full md:w-5/12">
                <Card className="group hover:shadow-card transition-smooth bg-gradient-card border-0">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 ${step.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
              
              {/* Step Number */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold hidden md:flex">
                {index + 1}
              </div>
              
              {/* Mobile Arrow */}
              <div className="md:hidden flex justify-center my-4">
                <ArrowRight className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link to="/dashboard">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6 h-auto">
              Start Your Journey Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default UserJourneySection;