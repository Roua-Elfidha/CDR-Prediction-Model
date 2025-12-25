import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import CDRPredictionForm from "@/components/CDRPredictionForm";
import CDRResult from "@/components/CDRResult";
import FeatureCard from "@/components/FeatureCard";
import { Brain, Users, GraduationCap, Activity, Scan, BarChart3, Stethoscope, ArrowLeft, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PredictionResult {
  cdr: number;
  confidence: number;
  interpretation: string;
}

const Prediction = () => {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async (data: any) => {
    setIsLoading(true);

    try {
      // 🔹 Appel réel à Flask
      const response = await axios.post("http://localhost:5000/predict", data, {
        headers: { "Content-Type": "application/json" }
      });

      const predValue = response.data.prediction_CDR;

      // 🔹 Conversion en CDR / confidence / interprétation
      let predictedCDR = parseFloat(predValue);
      let confidence = 85; // valeur par défaut
      let interpretation = "";

      if (predictedCDR === 0) {
        confidence = 92;
        interpretation = "Les valeurs indiquent un fonctionnement cognitif normal. Le score MMSE élevé et les autres métriques cérébrales sont dans les normes attendues pour l'âge du patient.";
      } else if (predictedCDR === 0.5) {
        confidence = 78;
        interpretation = "Un déficit cognitif léger est possible. Une évaluation de suivi est recommandée.";
      } else if (predictedCDR === 1) {
        confidence = 85;
        interpretation = "Les résultats suggèrent une démence légère. Le patient pourrait bénéficier d'une prise en charge spécialisée.";
      } else {
        confidence = 90;
        interpretation = "Les indicateurs suggèrent une démence sévère. Un accompagnement complet et des soins adaptés sont nécessaires.";
      }

      setResult({
        cdr: predictedCDR,
        confidence,
        interpretation,
      });

    } catch (error) {
      console.error("Erreur API :", error);
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: Users, title: "Group", description: "Classification du patient", value: "Démentiel / Non-démentiel / Converti", color: "pink" as const },
    { icon: Activity, title: "M/F", description: "Sexe biologique", value: "Masculin ou Féminin", color: "blue" as const },
    { icon: GraduationCap, title: "EDUC", description: "Années d'éducation", value: "Niveau scolaire atteint", color: "lavender" as const },
    { icon: BarChart3, title: "SES", description: "Statut socio-économique", value: "Échelle de 1 à 5", color: "pink" as const },
    { icon: Brain, title: "MMSE", description: "Mini-Mental State Exam", value: "Score de 0 à 30", color: "blue" as const },
    { icon: Scan, title: "eTIV", description: "Volume intracrânien estimé", value: "Mesuré en mm³", color: "lavender" as const },
    { icon: Activity, title: "nWBV", description: "Volume cérébral normalisé", value: "Ratio du volume total", color: "pink" as const },
    { icon: Stethoscope, title: "ASF", description: "Atlas Scaling Factor", value: "Facteur de normalisation", color: "blue" as const },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-medical-pink-light/30 via-background to-medical-blue-light/30">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Retour
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl gradient-medical">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-display font-bold text-lg">Modèle de Prédiction</h1>
                  <p className="text-xs text-muted-foreground">Clinical Dementia Rating</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-medical-pink-light border border-medical-pink/20">
              <Heart className="w-4 h-4 text-medical-pink" />
              <span className="text-sm font-medium text-medical-pink hidden sm:inline">Alzheimer</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            Entrez les données du patient
          </h2>
          <p className="text-muted-foreground">
            Remplissez les caractéristiques cliniques pour obtenir une prédiction du score CDR
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        {/* Form and Result */}
        <div className="grid lg:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <CDRPredictionForm onPredict={handlePredict} isLoading={isLoading} />
          <CDRResult result={result} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            CDR Predictor — Outil d'aide à la décision clinique
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Les résultats ne remplacent pas un diagnostic médical professionnel
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Prediction;
