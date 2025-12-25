import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, ArrowRight, Activity, Heart, Shield, Users } from "lucide-react";
import brainBg from "@/assets/brain-neural-bg.jpg";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image - More visible */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${brainBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Lighter overlay to show more of the image */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-border/30 bg-card/50 backdrop-blur-md">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl gradient-medical shadow-pink">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-display font-bold text-lg text-foreground">CDR Predictor</h1>
                  <p className="text-xs text-muted-foreground">Maladie d'Alzheimer</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-medical-pink-light/80 border border-medical-pink/20">
                <Heart className="w-4 h-4 text-medical-pink" />
                <span className="text-sm font-medium text-medical-pink hidden sm:inline">Sensibilisation Alzheimer</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20 text-primary text-sm font-medium mb-8 shadow-card">
              <Activity className="w-4 h-4" />
              Outil d'aide au diagnostic clinique
            </div>

            {/* Title */}
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Prédiction du Score{" "}
              <span className="bg-gradient-to-r from-medical-pink to-medical-blue bg-clip-text text-transparent">
                CDR
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Utilisez notre modèle d'intelligence artificielle pour estimer le 
              <strong className="text-foreground"> Clinical Dementia Rating </strong> 
              et aider au diagnostic précoce de la maladie d'Alzheimer.
            </p>

            {/* CTA Button */}
            <Link to="/prediction">
              <Button variant="medical" size="xl" className="shadow-pink group">
                Accéder au modèle
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-16">
              <div className="p-5 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/30 shadow-card">
                <div className="p-3 rounded-xl bg-medical-pink-light w-fit mx-auto mb-3">
                  <Brain className="w-6 h-6 text-medical-pink" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">Analyse cognitive</h3>
                <p className="text-sm text-muted-foreground">Évaluation basée sur le MMSE et les métriques cérébrales</p>
              </div>

              <div className="p-5 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/30 shadow-card">
                <div className="p-3 rounded-xl bg-medical-blue-light w-fit mx-auto mb-3">
                  <Shield className="w-6 h-6 text-medical-blue" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">Prédiction fiable</h3>
                <p className="text-sm text-muted-foreground">Modèle entraîné sur des données cliniques validées</p>
              </div>

              <div className="p-5 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/30 shadow-card">
                <div className="p-3 rounded-xl bg-medical-lavender-light w-fit mx-auto mb-3">
                  <Users className="w-6 h-6 text-medical-lavender" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">Aide au diagnostic</h3>
                <p className="text-sm text-muted-foreground">Support pour les professionnels de santé</p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/30 bg-card/50 backdrop-blur-md py-4">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs text-muted-foreground">
              Cet outil ne remplace pas un diagnostic médical professionnel
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
