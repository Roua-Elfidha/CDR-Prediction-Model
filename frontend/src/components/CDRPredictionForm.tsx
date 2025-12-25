import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Activity, User, GraduationCap, TrendingUp, Heart } from "lucide-react";

interface FormData {
  "Group": "Demented",
  "M/F": "M",
  "Age": 82,
  "EDUC": 16,
  "SES": 1,
  "MMSE": 28,
  "eTIV": 1693,
  "nWBV": 0.694,
  "ASF": 1.037
}


interface CDRPredictionFormProps {
  onPredict: (data: FormData) => void;
  isLoading: boolean;
}

const CDRPredictionForm = ({ onPredict, isLoading }: CDRPredictionFormProps) => {
  const [formData, setFormData] = useState<FormData>({
      "Group": "Demented",
      "M/F": "M",
      "Age": 82,
      "EDUC": 16,
      "SES": 1,
      "MMSE": 28,
      "eTIV": 1693,
      "nWBV": 0.694,
      "ASF": 1.037
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="shadow-card border-0 bg-card/95 backdrop-blur-md">
      <CardHeader className="pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-medical-pink-light">
            <Heart className="w-5 h-5 text-medical-pink" />
          </div>
          <div>
            <CardTitle className="font-display text-xl">Données du Patient</CardTitle>
            <CardDescription className="mt-1">
              Entrez les caractéristiques cliniques pour la prédiction
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Demographics Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-medical-pink uppercase tracking-wide">
              <User className="w-4 h-4" />
              Démographie
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label variant="medical" htmlFor="group">Groupe</Label>
                <Select onValueChange={(v) => handleChange("Group", v)}>
                  <SelectTrigger id="group" className="bg-card border-border/50">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Demented">Démentiel</SelectItem>
                    <SelectItem value="Nondemented">Non-démentiel</SelectItem>
                    <SelectItem value="Converted">Converti</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="gender">Sexe (M/F)</Label>
                <Select onValueChange={(v) => handleChange("M/F", v)}>
                  <SelectTrigger id="gender" className="bg-card border-border/50">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="M">Masculin</SelectItem>
                    <SelectItem value="F">Féminin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="age">Âge</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Ex: 75"
                  value={formData["Age"]}
                  onChange={(e) => handleChange("Age", e.target.value)}
                  className="border-border/50"
                />
              </div>
            </div>
          </div>

          {/* Education & Socioeconomic Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-medical-blue uppercase tracking-wide">
              <GraduationCap className="w-4 h-4" />
              Éducation & Statut socio-économique
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label variant="medical" htmlFor="educ">
                  EDUC <span className="text-xs text-muted-foreground">(Années d'éducation)</span>
                </Label>
                <Input
                  id="educ"
                  type="number"
                  placeholder="Ex: 12"
                  value={formData["EDUC"]}
                  onChange={(e) => handleChange("EDUC", e.target.value)}
                  className="border-border/50"
                />
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="ses">
                  SES <span className="text-xs text-muted-foreground">(Statut socio-économique 1-5)</span>
                </Label>
                <Select onValueChange={(v) => handleChange("SES", v)}>
                  <SelectTrigger id="ses" className="bg-card border-border/50">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Cognitive & Brain Metrics Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-medical-lavender uppercase tracking-wide">
              <Brain className="w-4 h-4" />
              Métriques cognitives & cérébrales
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label variant="medical" htmlFor="mmse">
                  MMSE <span className="text-xs text-muted-foreground">(Mini-Mental State 0-30)</span>
                </Label>
                <Input
                  id="mmse"
                  type="number"
                  placeholder="Ex: 27"
                  min="0"
                  max="30"
                  value={formData["MMSE"]}
                  onChange={(e) => handleChange("MMSE", e.target.value)}
                  className="border-border/50"
                />
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="etiv">
                  eTIV <span className="text-xs text-muted-foreground">(Volume intracrânien mm³)</span>
                </Label>
                <Input
                  id="etiv"
                  type="number"
                  placeholder="Ex: 1500"
                  value={formData["eTIV"]}
                  onChange={(e) => handleChange("eTIV", e.target.value)}
                  className="border-border/50"
                />
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="nwbv">
                  nWBV <span className="text-xs text-muted-foreground">(Volume cérébral normalisé)</span>
                </Label>
                <Input
                  id="nwbv"
                  type="number"
                  step="0.001"
                  placeholder="Ex: 0.736"
                  value={formData["nWBV"]}
                  onChange={(e) => handleChange("nWBV", e.target.value)}
                  className="border-border/50"
                />
              </div>

              <div className="space-y-2">
                <Label variant="medical" htmlFor="asf">
                  ASF <span className="text-xs text-muted-foreground">(Atlas Scaling Factor)</span>
                </Label>
                <Input
                  id="asf"
                  type="number"
                  step="0.001"
                  placeholder="Ex: 1.306"
                  value={formData["ASF"]}
                  onChange={(e) => handleChange("ASF", e.target.value)}
                  className="border-border/50"
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            variant="medical" 
            size="lg" 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Prédire le score CDR
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CDRPredictionForm;
