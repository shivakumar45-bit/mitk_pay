import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container py-20 md:py-32">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center mb-8">
              <BookOpen className="h-16 w-16 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Hello MITK Members
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Welcome to the official MITK payment portal for academic materials
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-md mx-auto">
              <Link to="/auth?type=student" className="w-full">
                <Button size="lg" className="gap-2 w-full">
                  Student Login / Register
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/auth?type=admin" className="w-full">
                <Button variant="outline" size="lg" className="w-full gap-2">
                  Admin Login
                  <ShieldCheck className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">MITK Portal</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 MITK Portal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
