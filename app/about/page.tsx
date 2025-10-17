'use client';
import { useEffect, useState } from "react";

export default function About() {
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

  return (
    <div className="relative min-h-screen">
      {/* Dim overlay for dark mode, always behind content */}
      {isDark && (
        <div className="absolute inset-0 bg-black bg-opacity-60 z-0 pointer-events-none transition-opacity duration-500" style={{backgroundColor: "rgba(0,0,0,0.6)"}} />
      )}
      <div className="relative z-10">
        <div className="min-h-screen p-8 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                About Me
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
            </div>

            {/* Content */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
                About Me
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                Hi! I’m Galo Matheny, a passionate IT student and aspiring Cyber Security professional. I enjoy building interactive websites and Java applications that solve real-world problems. My journey in tech started with simple HTML &amp; CSS pages, and over time, I’ve grown into exploring advanced concepts like Object-Oriented Programming, responsive design, and database integration.<br /><br />
                Outside of coding, I’m curious about technology trends like cloud computing, AI, and IoT. I also enjoy collaborating on group projects where I can apply both technical and creative skills to deliver solutions.
              </p>
              <h3 className="text-xl font-bold mb-2 text-blue-600">Skills</h3>
              <ul className="mb-6 list-none text-gray-700 dark:text-gray-300 pl-0">
                <li>Programming: Java, PHP, JavaScript</li>
                <li>Web Development</li>
                <li>Databases: MySQL, Firebase</li>
                <li>Tools: Git, NetBeans, VS Code, XAMPP</li>
              </ul>
              <h3 className="text-xl font-bold mb-2 text-blue-600">Interests</h3>
              <ul className="mb-6 list-none text-gray-700 dark:text-gray-300 pl-0">
                <li>Exploring new frameworks and APIs</li>
                <li>Designing modern and user-friendly UI</li>
                <li>Data analysis & problem solving</li>
                <li>Continuous learning & tech blogging</li>
              </ul>
              <h3 className="text-xl font-bold mb-2 text-bl ue-600">Education</h3>
              <ul className="mb-6 list-none text-gray-700 dark:text-gray-300 pl-0">
                <li>School: Gordon College</li>
                <li>Course: BSIT</li>
                <li>Year: 3rd Year</li>
                <li>Block: B</li>
              </ul>
              <h2 className="text-2xl font-semibold mb-4 text-blue-600">My Projects</h2>
              <div className="grid gap-6 md:grid-cols-3 card-container mb-4">
                <div className="card bg-white dark:bg-gray-700 rounded-xl shadow-md p-4">
                  <h3 className="font-bold text-lg mb-2">Calculator App</h3>
                  <p>A Java calculator with scientific features like log, square root, and cube root.</p>
                </div>
                <div className="card bg-white dark:bg-gray-700 rounded-xl shadow-md p-4">
                  <h3 className="font-bold text-lg mb-2">HarvestHub</h3>
                  <p>A platform connecting farmers directly to markets and consumers.</p>
                </div>
                <div className="card bg-white dark:bg-gray-700 rounded-xl shadow-md p-4">
                  <h3 className="font-bold text-lg mb-2">GCATS</h3>
                  <p>An attendance tracker system with QR scanner integration.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
