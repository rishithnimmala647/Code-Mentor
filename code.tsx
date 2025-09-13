import React, { useState, useEffect } from 'react';
import { Play, Home, User, Settings, BookOpen, Code, BarChart3, Users, Trophy, Check, X, Clock } from 'lucide-react';

const EducationalCodingPlatform = () => {
  const [activeTab, setActiveTab] = useState('tutorials');
  const [codeInput, setCodeInput] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState({
    completedExercises: 12,
    totalExercises: 25,
    badges: 3
  });

  useEffect(() => {
    // Simulate initial loading of content
    setTimeout(() => {
      setCodeInput(`function factorial(n) {
  if (n === 0) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}

// Call the function
console.log(factorial(5));`);
    }, 500);
  }, []);

  const analyzeCode = () => {
    setIsLoading(true);
    
    // Simulate code analysis (replace with real logic)
    setTimeout(() => {
      setAnalysisResult({
        errors: [
          {
            line: 1,
            message: "Missing JSDoc comment",
            type: "Style",
            severity: "Low"
          }
        ],
        suggestions: [
          "Consider using a loop instead of recursion for better performance with large numbers",
          "Add input validation to handle negative numbers"
        ],
        complexity: "O(n) - Linear time complexity",
        readability: "Good"
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Code className="h-8 w-8" />
            <h1 className="text-xl font-bold">CodeMentor</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-indigo-200 transition-colors">Home</a>
            <a href="#" className="hover:text-indigo-200 transition-colors">Tutorials</a>
            <a href="#" className="hover:text-indigo-200 transition-colors">Exercises</a>
            <a href="#" className="hover:text-indigo-200 transition-colors">Community</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded-lg transition-colors">
              Sign In
            </button>
            <button className="bg-white text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors font-medium">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Learning Path</h2>
            <ul className="space-y-2">
              <li className="flex items-center text-indigo-600 font-medium">
                <Check className="h-4 w-4 mr-2" />
                <span>Introduction to JavaScript</span>
              </li>
              <li className="flex items-center text-indigo-600 font-medium">
                <Check className="h-4 w-4 mr-2" />
                <span>Variables and Data Types</span>
              </li>
              <li className="flex items-center text-indigo-600 font-medium">
                <Check className="h-4 w-4 mr-2" />
                <span>Control Structures</span>
              </li>
              <li className="flex items-center text-gray-700">
                <Clock className="h-4 w-4 mr-2" />
                <span>Functions</span>
              </li>
              <li className="text-gray-400">
                <span className="ml-6">Object-Oriented Programming</span>
              </li>
              <li className="text-gray-400">
                <span className="ml-6">Asynchronous JavaScript</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Achievements</h2>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-yellow-100 rounded-lg p-2 flex flex-col items-center">
                <Trophy className="h-6 w-6 text-yellow-600 mb-1" />
                <span className="text-xs text-yellow-700">Beginner</span>
              </div>
              <div className="bg-yellow-100 rounded-lg p-2 flex flex-col items-center">
                <Trophy className="h-6 w-6 text-yellow-600 mb-1" />
                <span className="text-xs text-yellow-700">Quick Learner</span>
              </div>
              <div className="bg-yellow-100 rounded-lg p-2 flex flex-col items-center">
                <Trophy className="h-6 w-6 text-yellow-600 mb-1" />
                <span className="text-xs text-yellow-700">Problem Solver</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Functions Tutorial</h1>
              <div className="flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                <BookOpen className="h-4 w-4" />
                <span>Intermediate</span>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-600 mb-4">
                Functions are one of the fundamental building blocks in JavaScript. A function is a set of statements that performs a task or calculates a value.
              </p>
              <div className="bg-gray-100 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-gray-700 mb-2">Learning Objectives</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Understand function declaration and expression</li>
                  <li>Learn about parameters and return values</li>
                  <li>Explore different types of functions</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-700 mb-2">Code Editor</h3>
                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-800 text-gray-200 p-2 text-sm">
                      JavaScript
                    </div>
                    <textarea
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      className="w-full h-64 p-4 font-mono text-sm bg-gray-900 text-gray-100 outline-none resize-none"
                      spellCheck="false"
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <button 
                    onClick={analyzeCode}
                    disabled={isLoading}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center disabled:opacity-50 transition-colors"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    {isLoading ? 'Analyzing...' : 'Run & Analyze'}
                  </button>
                  <div className="flex space-x-2">
                    <button className="border border-gray-300 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors">
                      Reset
                    </button>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Submit
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Analysis Results</h3>
                <div className="border rounded-lg p-4 h-80 overflow-y-auto">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="animate-pulse text-gray-500">Analyzing your code...</div>
                    </div>
                  ) : analysisResult ? (
                    <div>
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Errors & Warnings</h4>
                        {analysisResult.errors.length > 0 ? (
                          <ul className="space-y-2">
                            {analysisResult.errors.map((error, index) => (
                              <li key={index} className="flex items-start">
                                <X className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                  <span className="text-red-600 font-medium">Line {error.line}: </span>
                                  <span className="text-gray-600">{error.message}</span>
                                  <span className="ml-2 text-xs bg-gray-200 px-2 py-0.5 rounded">
                                    {error.type} - {error.severity}
                                  </span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="flex items-center text-green-600">
                            <Check className="h-5 w-5 mr-2" />
                            No errors found
                          </div>
                        )}
                      </div>

                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Suggestions</h4>
                        <ul className="space-y-2">
                          {analysisResult.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start">
                              <div className="bg-blue-100 p-2 rounded-lg w-full">
                                <span className="text-blue-700">{suggestion}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-gray-700 mb-1">Complexity</h4>
                          <div className="text-sm text-gray-600 bg-gray-100 p-2 rounded">
                            {analysisResult.complexity}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-700 mb-1">Readability</h4>
                          <div className="text-sm text-gray-600 bg-gray-100 p-2 rounded">
                            {analysisResult.readability}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      Run your code to see analysis results
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Exercise Section */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Practice Exercises</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-700">String Reversal</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Easy</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Write a function that reverses a string without using built-in methods.</p>
                <button className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-2 rounded-lg text-sm transition-colors">
                  Start Exercise
                </button>
              </div>

              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-700">Array Filtering</h3>
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Medium</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Implement a function that filters array elements based on a callback.</p>
                <button className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-2 rounded-lg text-sm transition-colors">
                  Start Exercise
                </button>
              </div>

              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-700">Memoization</h3>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">Hard</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Create a memoization function to cache results of expensive function calls.</p>
                <button className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-2 rounded-lg text-sm transition-colors">
                  Start Exercise
                </button>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Your Progress</h2>
            
            <div className="flex items-center mb-6">
              <div className="flex-1">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Course Completion</span>
                  <span>{Math.round((progress.completedExercises / progress.totalExercises) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-indigo-600 h-2.5 rounded-full" 
                    style={{ width: `${(progress.completedExercises / progress.totalExercises) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="ml-6 text-center">
                <div className="text-2xl font-bold text-indigo-700">{progress.badges}</div>
                <div className="text-sm text-gray-600">Badges</div>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition-colors">
                Continue Learning
              </button>
              <button className="flex-1 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 py-2 rounded-lg transition-colors">
                View All Exercises
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="grid grid-cols-5 p-2">
          <button 
            onClick={() => setActiveTab('home')} 
            className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'home' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs mt-1">Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('tutorials')} 
            className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'tutorials' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-xs mt-1">Learn</span>
          </button>
          <button 
            onClick={() => setActiveTab('practice')} 
            className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'practice' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
          >
            <Code className="h-5 w-5" />
            <span className="text-xs mt-1">Practice</span>
          </button>
          <button 
            onClick={() => setActiveTab('progress')} 
            className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'progress' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
          >
            <BarChart3 className="h-5 w-5" />
            <span className="text-xs mt-1">Progress</span>
          </button>
          <button 
            onClick={() => setActiveTab('profile')} 
            className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'profile' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
          >
            <User className="h-5 w-5" />
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EducationalCodingPlatform;
