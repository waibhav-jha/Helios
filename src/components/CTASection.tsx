import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-3xl mx-auto text-white">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-accent" />
            <span className="text-accent font-medium text-lg">Ready to Transform Your Career?</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your AI Career Advisor
            <br />
            <span className="text-accent">Awaits You</span>
          </h2>
          
          <p className="text-xl md:text-2xl mb-10 text-gray-200 leading-relaxed">
            Join thousands of students who've discovered their perfect career path with Helios. 
            Start your personalized journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button variant="accent" size="lg" className="text-lg px-10 py-6 h-auto text-lg">
                Get Started Free
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-10 py-6 h-auto border-white/30 text-white hover:bg-white/10">
              Schedule Demo
            </Button>
          </div>
          
          <p className="text-gray-400 mt-6">
            ✨ No credit card required • 🚀 Get results in minutes • 🎯 100% personalized
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;