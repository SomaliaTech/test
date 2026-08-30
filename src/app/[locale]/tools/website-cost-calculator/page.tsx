"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, CheckCircle2, ArrowRight } from "lucide-react";

const websiteTypes = [
  { id: "business", label: { so: "Website Ganacsi", en: "Business Website" } },
  { id: "ecommerce", label: { so: "E-commerce", en: "E-commerce" } },
  { id: "webapp", label: { so: "Web Application", en: "Web Application" } },
  { id: "marketplace", label: { so: "Marketplace", en: "Marketplace" } },
  { id: "booking", label: { so: "Booking Platform", en: "Booking Platform" } },
  { id: "education", label: { so: "Education Platform", en: "Education Platform" } },
];

const features = [
  { id: "auth", label: { so: "Authentication", en: "Authentication" } },
  { id: "payments", label: { so: "Payments", en: "Payments" } },
  { id: "admin", label: { so: "Admin Dashboard", en: "Admin Dashboard" } },
  { id: "notifications", label: { so: "Notifications", en: "Notifications" } },
  { id: "search", label: { so: "Search", en: "Search" } },
  { id: "reviews", label: { so: "Reviews", en: "Reviews" } },
  { id: "multilang", label: { so: "Multi-language", en: "Multi-language" } },
  { id: "analytics", label: { so: "Analytics", en: "Analytics" } },
];

export default function WebsiteCostCalculatorPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [platforms, setPlatforms] = useState<string[]>(["web"]);

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId)
        ? prev.filter((f) => f !== featureId)
        : [...prev, featureId]
    );
  };

  const togglePlatform = (platformId: string) => {
    setPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((p) => p !== platformId)
        : [...prev, platformId]
    );
  };

  const calculateComplexity = () => {
    let score = 0;
    
    if (selectedType === "business") score += 1;
    else if (selectedType === "ecommerce") score += 3;
    else if (selectedType === "webapp") score += 4;
    else if (selectedType === "marketplace") score += 5;
    else if (selectedType === "booking") score += 4;
    else if (selectedType === "education") score += 3;

    score += selectedFeatures.length;

    if (platforms.includes("mobile")) score += 2;

    return score;
  };

  const complexity = calculateComplexity();
  
  const getComplexityLabel = (score: number) => {
    if (score <= 3) return { so: "Fudud", en: "Simple" };
    if (score <= 6) return { so: "Dhexdhexaad", en: "Medium" };
    if (score <= 9) return { so: "Adag", en: "Complex" };
    return { so: "Aad u adag", en: "Very Complex" };
  };

  const complexityLabel = getComplexityLabel(complexity);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Website Cost Calculator
            </h1>
            <p className="text-muted-foreground text-lg">
              Get an estimate of your website development complexity
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      s <= step
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`w-12 h-0.5 ${
                        s < step ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Step {step} of 4
              </CardTitle>
              <CardDescription>
                {step === 1 && "What type of website do you need?"}
                {step === 2 && "Select the features you need"}
                {step === 3 && "Which platforms do you need?"}
                {step === 4 && "Your estimated complexity"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === 1 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {websiteTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        selectedType === type.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="font-medium">{type.label.en}</div>
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {features.map((feature) => (
                    <button
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-3 rounded-lg border text-left transition-all flex items-center justify-between ${
                        selectedFeatures.includes(feature.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span>{feature.label.en}</span>
                      {selectedFeatures.includes(feature.id) && (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <button
                    onClick={() => togglePlatform("web")}
                    className={`w-full p-4 rounded-lg border text-left transition-all ${
                      platforms.includes("web")
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium">Web</div>
                    <div className="text-sm text-muted-foreground">
                      Responsive website accessible on all devices
                    </div>
                  </button>
                  <button
                    onClick={() => togglePlatform("mobile")}
                    className={`w-full p-4 rounded-lg border text-left transition-all ${
                      platforms.includes("mobile")
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium">Mobile App</div>
                    <div className="text-sm text-muted-foreground">
                      iOS and Android applications
                    </div>
                  </button>
                </div>
              )}

              {step === 4 && (
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="text-sm text-muted-foreground mb-2">
                      Project complexity
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">
                      {complexityLabel.en}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {complexityLabel.so}
                    </div>
                  </div>

                  <div className="w-full bg-muted rounded-full h-4 mb-6">
                    <div
                      className="bg-primary h-4 rounded-full transition-all"
                      style={{ width: `${Math.min((complexity / 12) * 100, 100)}%` }}
                    />
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <div className="text-sm text-muted-foreground mb-2">
                      Estimated range
                    </div>
                    <div className="text-lg font-medium">
                      Contact us for an exact proposal
                    </div>
                  </div>

                  <Button onClick={() => window.location.href = "/contact"}>
                    Discuss your project →
                  </Button>
                </div>
              )}

              <div className="flex justify-between mt-6">
                {step > 1 ? (
                  <Button variant="outline" onClick={() => setStep(step - 1)}>
                    Back
                  </Button>
                ) : (
                  <div />
                )}
                
                {step < 4 && (
                  <Button
                    onClick={() => setStep(step + 1)}
                    disabled={
                      (step === 1 && !selectedType) ||
                      (step === 2 && selectedFeatures.length === 0)
                    }
                  >
                    Next
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
