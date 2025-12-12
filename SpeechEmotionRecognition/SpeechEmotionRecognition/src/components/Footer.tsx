import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-4 px-6 bg-gray-100 border-t">
      <div className="container mx-auto text-center text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} Healthcare Emotion Analysis | AI-Powered Mental Wellness
        <p className="mt-1 text-xs">
          Disclaimer: This application provides general information and is not a substitute for professional medical advice.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
