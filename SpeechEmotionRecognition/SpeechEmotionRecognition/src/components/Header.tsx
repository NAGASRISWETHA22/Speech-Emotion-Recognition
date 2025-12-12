
import React from "react";
import { Mic, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header className="w-full py-4 px-6 bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Mic size={24} />
          <span>Healthcare Emotion Analysis</span>
          <Heart size={18} className="text-red-300" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
