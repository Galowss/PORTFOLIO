'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [buttonText, setButtonText] = useState("Click Me!");
  const [textColor, setTextColor] = useState("text-gray-800 dark:text-gray-200");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const observer = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    observer();
    const mutationObserver = new MutationObserver(observer);
    mutationObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mutationObserver.disconnect();
  }, []);

  const handleButtonClick = () => {
    const colors = ["text-blue-600", "text-green-600", "text-purple-600", "text-pink-600", "text-yellow-600"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setTextColor(randomColor);
    setButtonText("Color Changed! 🎨");
    
    setTimeout(() => {
      setButtonText("Click Me!");
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center w-full overflow-hidden">
      {/* Dim overlay for dark mode, always behind content */}
      {isDark && (
        <div className="absolute inset-0 bg-black bg-opacity-60 z-0 pointer-events-none transition-opacity duration-500" style={{backgroundColor: "rgba(0,0,0,0.6)"}} />
      )}
      <div className="relative z-10 w-full flex items-center justify-center h-full">
        <main className="max-w-4xl w-full">
          {/* Profile Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
            {/* Profile Picture */}
            <div className="flex justify-center mb-8">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg">
                <Image
                  src="/1729587376543.jpg"
                  alt="Profile Picture"
                  width={160}
                  height={160}
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Name and Title */}
            <div className="text-center mb-6">
              <h1 className={`text-4xl md:text-5xl font-bold mb-2 transition-colors duration-300 ${textColor}`}>
                Galo Matheny
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                IT Student & Aspiring Cyber Security Professional
              </p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4 mb-8">
              <a
                href="https://github.com/Galowss"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/john-gabriel-galo-matheny-8051a6334/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a
                href="https://www.facebook.com/galo.matheny.9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.896 2.003H5.104A3.102 3.102 0 002 5.1v13.8a3.102 3.102 0 003.104 3.097h7.427v-6.008H8.691v-2.34h3.84V9.845c0-3.8 2.32-5.872 5.713-5.872 1.656 0 3.384.296 3.384.296v3.72h-1.907c-1.88 0-2.463 1.168-2.463 2.37v2.84h4.18l-.668 2.34h-3.512V22h6.888A3.102 3.102 0 0022 18.9V5.1a3.102 3.102 0 00-3.104-3.097z"/>
                </svg>
                Facebook
              </a>
            </div>

            {/* Interactive Button */}
            <div className="flex justify-center">
              <button
                onClick={handleButtonClick}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                {buttonText}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
