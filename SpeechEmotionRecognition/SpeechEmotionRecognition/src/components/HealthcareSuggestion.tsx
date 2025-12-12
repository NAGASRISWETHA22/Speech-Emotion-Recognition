import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Heart, Smile, Brain, Coffee, Umbrella, Sun, Headphones, Moon
} from "lucide-react";

interface HealthcareSuggestionProps {
  emotion: string;
}

const HealthcareSuggestion: React.FC<HealthcareSuggestionProps> = ({ emotion }) => {
  const getSuggestionContent = () => {
    switch (emotion.toLowerCase()) {
      case "happy":
        return {
          title: "Maintaining Positive Mental Health",
          icon: <Smile className="h-8 w-8 text-yellow-500" />,
          suggestions: [
            "Continue activities that bring you joy and fulfillment",
            "Share your positive energy with others through volunteering",
            "Journal about positive experiences to revisit during challenging times",
            "Practice gratitude meditation to maintain emotional balance"
          ]
        };
      case "sad":
        return {
          title: "Managing Sadness and Depression",
          icon: <Umbrella className="h-8 w-8 text-blue-500" />,
          suggestions: [
            "Reach out to a trusted friend, family member, or mental health professional",
            "Engage in light physical activity like walking to boost endorphins",
            "Practice self-compassion and avoid self-criticism",
            "Establish a consistent sleep schedule to support emotional regulation"
          ]
        };
      case "angry":
        return {
          title: "Anger Management Techniques",
          icon: <Coffee className="h-8 w-8 text-red-500" />,
          suggestions: [
            "Practice deep breathing exercises (4-7-8 technique) during moments of frustration",
            "Engage in physical activity to release tension",
            "Consider cognitive restructuring to reframe triggering situations",
            "Try progressive muscle relaxation to reduce physical symptoms of anger"
          ]
        };
      case "fearful":
        return {
          title: "Coping with Anxiety and Fear",
          icon: <Moon className="h-8 w-8 text-purple-500" />,
          suggestions: [
            "Practice grounding techniques using the 5-4-3-2-1 sensory method",
            "Use guided meditation apps designed for anxiety reduction",
            "Consider cognitive behavioral therapy techniques",
            "Maintain a regular exercise routine to reduce stress hormones"
          ]
        };
      case "disgusted":
        return {
          title: "Processing Negative Feelings",
          icon: <Brain className="h-8 w-8 text-green-500" />,
          suggestions: [
            "Practice mindfulness to observe feelings without judgment",
            "Engage in activities that cleanse your emotional palette",
            "Consider journaling to explore triggers of disgust feelings",
            "Create environmental changes that promote positive feelings"
          ]
        };
      case "surprised":
        return {
          title: "Managing Unexpected Changes",
          icon: <Sun className="h-8 w-8 text-pink-500" />,
          suggestions: [
            "Allow yourself time to process unexpected information",
            "Practice adaptive thinking to find opportunities in change",
            "Use mindfulness to stay present during uncertain periods",
            "Develop resilience through positive self-talk and reflection"
          ]
        };
      case "neutral":
      default:
        return {
          title: "Maintaining Emotional Balance",
          icon: <Headphones className="h-8 w-8 text-gray-500" />,
          suggestions: [
            "Incorporate mindfulness practices into your daily routine",
            "Engage in activities that stimulate different emotions",
            "Practice emotional awareness through regular self-check-ins",
            "Balance work and leisure activities for overall wellbeing"
          ]
        };
    }
  };

  const { title, icon, suggestions } = getSuggestionContent();

  return (
    <Card className="border shadow-sm bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          {icon}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <h3 className="font-medium mb-3">Healthcare Suggestions:</h3>
        <ul className="space-y-2">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-2">
              <Heart className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default HealthcareSuggestion;