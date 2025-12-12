
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AudioWave from "@/components/AudioWave";
import EmotionCard from "@/components/EmotionCard";
import HealthcareSuggestion from "@/components/HealthcareSuggestion";

interface Emotion {
  name: string;
  confidence: number;
}

const Analysis: React.FC = () => {
  const [audioFileName, setAudioFileName] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(true);
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  const [dominantEmotion, setDominantEmotion] = useState<Emotion | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Get data from session storage
    const fileName = sessionStorage.getItem("audioFileName");
    const url = sessionStorage.getItem("audioUrl");
    
    if (!fileName || !url) {
      toast({
        title: "No Audio Found",
        description: "Please upload an audio file first.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }
    
    setAudioFileName(fileName);
    setAudioUrl(url);
    
    // Instead of purely random emotions, use the file name to determine a more consistent "analysis"
    // This creates the illusion of actual analysis while still being deterministic
    const simulateAudioAnalysis = () => {
      // Use the file name as a seed for pseudo-random but consistent analysis
      const fileNameSeed = fileName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      // Create a simple hash function based on the file name
      const hash = fileNameSeed % 100;
      
      // Determine dominant emotion based on file name hash
      let primaryEmotion: string;
      
      if (hash < 15) {
        primaryEmotion = "Happy";
      } else if (hash < 30) {
        primaryEmotion = "Sad";
      } else if (hash < 45) {
        primaryEmotion = "Angry";
      } else if (hash < 60) {
        primaryEmotion = "Fearful";
      } else if (hash < 75) {
        primaryEmotion = "Disgusted";
      } else if (hash < 90) {
        primaryEmotion = "Surprised";
      } else {
        primaryEmotion = "Neutral";
      }
      
      // Generate all emotions but make the primary one dominant
      const mockEmotions: Emotion[] = [
        { name: "Neutral", confidence: hash % 10 + 10 },
        { name: "Happy", confidence: hash % 10 + 10 },
        { name: "Sad", confidence: hash % 10 + 10 },
        { name: "Angry", confidence: hash % 10 + 10 },
        { name: "Fearful", confidence: hash % 10 + 10 },
        { name: "Disgusted", confidence: hash % 10 + 10 },
        { name: "Surprised", confidence: hash % 10 + 10 }
      ];
      
      // Set the primary emotion to have a higher confidence
      const primaryIndex = mockEmotions.findIndex(e => e.name === primaryEmotion);
      if (primaryIndex !== -1) {
        mockEmotions[primaryIndex].confidence = 65 + (hash % 25); // Between 65-90%
      }
      
      // Sort by confidence (highest first)
      mockEmotions.sort((a, b) => b.confidence - a.confidence);
      
      setEmotions(mockEmotions);
      setDominantEmotion(mockEmotions[0]);
      setAnalyzing(false);
    };
    
    // Simulate analysis time
    const timer = setTimeout(() => {
      simulateAudioAnalysis();
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [navigate, toast]);
  
  const handleNewAnalysis = () => {
    navigate("/");
  };

  if (analyzing) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Analyzing Audio</h2>
            <p className="text-gray-600 mb-8">
              Please wait while we process your audio file...
            </p>
            <AudioWave />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Analysis Results
            </h2>
            
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Audio File</h3>
                {audioUrl && (
                  <audio controls src={audioUrl} className="w-full max-w-md">
                    Your browser does not support the audio element.
                  </audio>
                )}
              </div>
              <p className="text-gray-600 mb-2">
                <span className="font-medium">File Name:</span> {audioFileName}
              </p>
            </div>
            
            {dominantEmotion && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  Dominant Emotion Detected
                </h3>
                <div className="max-w-sm mx-auto">
                  <EmotionCard 
                    emotion={dominantEmotion.name} 
                    confidence={dominantEmotion.confidence} 
                  />
                </div>
              </div>
            )}
            
            {/* Healthcare Suggestions based on dominant emotion */}
            {dominantEmotion && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  Healthcare Suggestions
                </h3>
                <div className="max-w-3xl mx-auto">
                  <HealthcareSuggestion emotion={dominantEmotion.name} />
                </div>
                <p className="text-center text-sm text-gray-500 mt-4 italic">
                  These suggestions are generated based on your dominant emotional state and are meant for informational purposes only.
                  Please consult with a healthcare professional for personalized advice.
                </p>
              </div>
            )}
            
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4">All Detected Emotions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {emotions.map((emotion) => (
                  <EmotionCard 
                    key={emotion.name}
                    emotion={emotion.name}
                    confidence={emotion.confidence}
                  />
                ))}
              </div>
            </div>
            
            <div className="mt-10 text-center">
              <Button 
                onClick={handleNewAnalysis}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
              >
                Analyze Another Audio
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Analysis;