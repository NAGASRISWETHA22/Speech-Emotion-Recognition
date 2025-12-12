import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Smile, Frown, Angry, AlertCircle, Meh, ThumbsDown, Heart
} from "lucide-react";

interface EmotionCardProps {
  emotion: string;
  confidence: number;
}

const EmotionCard: React.FC<EmotionCardProps> = ({ emotion, confidence }) => {
  const getEmotionIcon = () => {
    switch (emotion.toLowerCase()) {
      case "happy":
        return <Smile className="h-8 w-8 text-emotion-happy" />;
      case "sad":
        return <Frown className="h-8 w-8 text-emotion-sad" />;
      case "angry":
        return <Angry className="h-8 w-8 text-emotion-angry" />;
      case "fearful":
        return <AlertCircle className="h-8 w-8 text-emotion-fearful" />;
      case "disgusted":
        return <ThumbsDown className="h-8 w-8 text-emotion-disgusted" />;
      case "surprised":
        return <Heart className="h-8 w-8 text-emotion-surprised" />;
      case "neutral":
      default:
        return <Meh className="h-8 w-8 text-emotion-neutral" />;
    }
  };

  const getEmotionColor = () => {
    switch (emotion.toLowerCase()) {
      case "happy":
        return "bg-yellow-50 border-yellow-200";
      case "sad":
        return "bg-blue-50 border-blue-200";
      case "angry":
        return "bg-red-50 border-red-200";
      case "fearful":
        return "bg-purple-50 border-purple-200";
      case "disgusted":
        return "bg-green-50 border-green-200";
      case "surprised":
        return "bg-pink-50 border-pink-200";
      case "neutral":
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <Card className={`border ${getEmotionColor()} shadow-sm`}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          {getEmotionIcon()}
          <span>{emotion}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full bg-primary`}
            style={{ width: `${confidence}%` }}
          ></div>
        </div>
        <p className="text-right text-sm text-gray-500 mt-1">
          {confidence.toFixed(1)}% confidence
        </p>
      </CardContent>
    </Card>
  );
};

export default EmotionCard;
