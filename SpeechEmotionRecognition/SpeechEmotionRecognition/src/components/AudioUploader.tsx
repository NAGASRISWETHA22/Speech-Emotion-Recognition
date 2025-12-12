import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, FileAudio, Play, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

interface AudioUploaderProps {
  onAudioUploaded: (audio: File) => void;
}

const AudioUploader: React.FC<AudioUploaderProps> = ({ onAudioUploaded }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.includes("audio")) {
        setSelectedFile(file);
        if (audioRef.current) {
          audioRef.current.src = URL.createObjectURL(file);
        }
      } else {
        toast({
          title: "Invalid File Type",
          description: "Please select an audio file.",
          variant: "destructive",
        });
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFile) {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
        onAudioUploaded(selectedFile);
        setIsUploading(false);
        navigate("/analysis");
      }, 1500);
    } else {
      toast({
        title: "No File Selected",
        description: "Please select an audio file to analyze.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 
                  flex flex-col items-center justify-center cursor-pointer
                  hover:border-primary transition-colors"
        onClick={handleUploadClick}
      >
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />
        {!selectedFile ? (
          <div className="text-center">
            <Upload
              size={48}
              className="mx-auto mb-4 text-gray-400"
              strokeWidth={1}
            />
            <p className="text-lg font-medium text-gray-700">Upload Audio File</p>
            <p className="text-sm text-gray-500 mt-1">
              Click to browse or drag and drop
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Supported formats: MP3, WAV, M4A
            </p>
          </div>
        ) : (
          <div className="text-center w-full">
            <FileAudio
              size={32}
              className="mx-auto mb-2 text-primary"
            />
            <p className="text-md font-medium text-gray-700 truncate max-w-full">
              {selectedFile.name}
            </p>
            <div className="mt-4 flex justify-center">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayPause();
                }}
              >
                {isPlaying ? "Pause" : "Play"} <Play size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <audio ref={audioRef} className="hidden" />
      
      {selectedFile && (
        <div className="mt-6 flex justify-center">
          <Button 
            onClick={handleSubmit}
            disabled={isUploading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            {isUploading ? (
              "Analyzing..."
            ) : (
              <>
                Analyze Emotion <ArrowUp className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default AudioUploader;
