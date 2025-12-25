import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, Brain } from "lucide-react";

interface CDRResultProps {
  result: {
    cdr: number;
    confidence: number;
    interpretation: string;
  } | null;
}

const CDRResult = ({ result }: CDRResultProps) => {
  if (!result) {
    return (
      <Card className="shadow-card border-0 bg-card/95 backdrop-blur-md h-full">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-medical-blue-light">
              <Brain className="w-5 h-5 text-medical-blue" />
            </div>
            <div>
              <CardTitle className="font-display text-xl">Résultat de la Prédiction</CardTitle>
              <CardDescription>
                Le résultat apparaîtra ici après l'analyse
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-medical-pink-light to-medical-blue-light flex items-center justify-center mb-4 animate-pulse-soft">
            <Info className="w-10 h-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground max-w-xs">
            Remplissez le formulaire et cliquez sur "Prédire" pour obtenir une estimation du score CDR
          </p>
        </CardContent>
      </Card>
    );
  }

  const getCDRLevel = (cdr: number) => {
    if (cdr === 0) return { 
      label: "Normal", 
      color: "text-medical-green", 
      bgColor: "bg-medical-green-light",
      borderColor: "border-medical-green/20",
      icon: CheckCircle2,
      description: "Pas de démence détectée"
    };
    if (cdr === 0.5) return { 
      label: "Démence questionnable", 
      color: "text-medical-blue", 
      bgColor: "bg-medical-blue-light",
      borderColor: "border-medical-blue/20",
      icon: Info,
      description: "Déficit cognitif léger possible"
    };
    if (cdr === 1) return { 
      label: "Démence légère", 
      color: "text-medical-lavender", 
      bgColor: "bg-medical-lavender-light",
      borderColor: "border-medical-lavender/20",
      icon: AlertTriangle,
      description: "Troubles cognitifs légers"
    };
    if (cdr === 2) return { 
      label: "Démence modérée", 
      color: "text-medical-coral", 
      bgColor: "bg-medical-coral-light",
      borderColor: "border-medical-coral/20",
      icon: AlertCircle,
      description: "Troubles cognitifs significatifs"
    };
    return { 
      label: "Démence sévère", 
      color: "text-destructive", 
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive/20",
      icon: AlertCircle,
      description: "Troubles cognitifs graves"
    };
  };

  const level = getCDRLevel(result.cdr);
  const Icon = level.icon;

  return (
    <Card className="shadow-card border-0 bg-card/95 backdrop-blur-md h-full animate-fade-in">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-medical-blue-light">
            <Brain className="w-5 h-5 text-medical-blue" />
          </div>
          <div>
            <CardTitle className="font-display text-xl">Résultat de la Prédiction</CardTitle>
            <CardDescription>
              Analyse complétée avec succès
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Result */}
        <div className={`p-6 rounded-2xl ${level.bgColor} border ${level.borderColor} text-center`}>
          <div className="flex justify-center mb-3">
            <div className={`p-3 rounded-full bg-card shadow-sm`}>
              <Icon className={`w-8 h-8 ${level.color}`} />
            </div>
          </div>
          <div className={`text-4xl font-bold font-display ${level.color} mb-2`}>
            CDR {result.cdr}
          </div>
          <div className={`text-lg font-semibold ${level.color}`}>
            {level.label}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {level.description}
          </p>
        </div>

        {/* Confidence Score */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Niveau de confiance</span>
            <span className="font-semibold">{result.confidence}%</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-medical rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>

        {/* Interpretation */}
        <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
          <h4 className="font-semibold text-sm mb-2 text-foreground">Interprétation</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {result.interpretation}
          </p>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-medical-pink-light border border-medical-pink/20 text-xs text-muted-foreground">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-medical-pink" />
          <p>
            Ce résultat est une estimation basée sur un modèle prédictif pour la maladie d'Alzheimer. 
            Il ne remplace pas un diagnostic médical professionnel.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CDRResult;
