import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Map, Zap, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Skill DNA Profiler",
    description: "Advanced AI analyzes your resume and projects to create a comprehensive skill profile and learning style assessment.",
    gradient: "from-primary to-primary-glow"
  },
  {
    icon: Map,
    title: "FutureScape Explorer", 
    description: "Interactive visualization of career paths with predictions of emerging skills and future role opportunities.",
    gradient: "from-secondary to-secondary-glow"
  },
  {
    icon: Zap,
    title: "Adaptive Skill Sprint",
    description: "Personalized learning plans with bite-sized sprints and practical projects tailored to your learning style.",
    gradient: "from-accent to-accent-glow"
  },
  {
    icon: MessageSquare,
    title: "AI Interview Co-Pilot",
    description: "Dynamic mock interviews with real-time feedback and adaptive follow-up questions powered by advanced AI.",
    gradient: "from-purple-600 to-pink-600"
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Powered by Advanced AI
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four revolutionary features that transform how students navigate their career journey
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-glow transition-smooth cursor-pointer bg-gradient-card border-0">
              <CardHeader>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;