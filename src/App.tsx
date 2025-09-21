import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, Waves, Mountain, TreePine, RotateCcw, CheckCircle, XCircle, Star, Trophy } from 'lucide-react';

const WaterCycleGame = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [wrongClick, setWrongClick] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [animationActive, setAnimationActive] = useState('');
  const [showSplash, setShowSplash] = useState(false);
  const [splashType, setSplashType] = useState('');

  const waterCycleSteps = [
    {
      id: 'sun',
      name: 'Solar Energy',
      description: 'The sun provides energy to heat water',
      instruction: 'Click on the SUN to start the water cycle!',
      icon: Sun,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100',
      position: { top: '10%', right: '10%' }
    },
    {
      id: 'evaporation',
      name: 'Evaporation',
      description: 'Water turns into invisible water vapor',
      instruction: 'Click on the OCEAN to see evaporation!',
      icon: Waves,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100',
      position: { bottom: '15%', left: '20%' }
    },
    {
      id: 'condensation',
      name: 'Condensation',
      description: 'Water vapor forms clouds in the sky',
      instruction: 'Click on the CLOUDS where water vapor condenses!',
      icon: Cloud,
      color: 'text-gray-500',
      bgColor: 'bg-gray-100',
      position: { top: '20%', left: '30%' }
    },
    {
      id: 'precipitation',
      name: 'Precipitation',
      description: 'Water falls as rain, snow, or hail',
      instruction: 'Click on the RAIN CLOUD to make it precipitate!',
      icon: CloudRain,
      color: 'text-blue-600',
      bgColor: 'bg-blue-200',
      position: { top: '25%', right: '25%' }
    },
    {
      id: 'collection',
      name: 'Collection',
      description: 'Water collects in rivers, lakes, and oceans',
      instruction: 'Click on the MOUNTAINS where water collects and flows down!',
      icon: Mountain,
      color: 'text-gray-700',
      bgColor: 'bg-gray-200',
      position: { bottom: '30%', right: '15%' }
    }
  ];

  const handleStepClick = (stepId: string, stepIndex: number) => {
    if (stepIndex === currentStep) {
      // Correct click - show splash effect
      setAnimationActive(stepId);
      setSplashType(stepId);
      setShowSplash(true);
      setScore(score + 20);
      setWrongClick(false);
      setShowHint(false);
      
      // Hide splash after animation
      setTimeout(() => {
        setShowSplash(false);
      }, 2000);
      
      // Move to next step after animation
      setTimeout(() => {
        if (currentStep < waterCycleSteps.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          setGameCompleted(true);
        }
        setAnimationActive('');
        setSplashType('');
      }, 2500);
    } else {
      // Wrong click
      setWrongClick(true);
      setShowHint(true);
      setTimeout(() => {
        setWrongClick(false);
      }, 2000);
    }
  };

  const resetGame = () => {
    setCurrentStep(0);
    setScore(0);
    setGameCompleted(false);
    setWrongClick(false);
    setShowHint(false);
    setAnimationActive('');
    setShowSplash(false);
    setSplashType('');
  };

  const getScoreMessage = () => {
    if (score === 100) return "Perfect! You're a Water Cycle Master!";
    if (score >= 80) return "Excellent! You understand the water cycle well!";
    if (score >= 60) return "Good job! Keep learning about water cycles!";
    return "Nice try! Practice makes perfect!";
  };

  if (gameCompleted) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-green-500 rounded-3xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-white bg-opacity-10 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <div className="mb-6 animate-bounce">
              <Trophy className="w-20 h-20 mx-auto mb-4 text-yellow-300" />
              <h1 className="text-4xl font-bold mb-2">Congratulations!</h1>
              <p className="text-xl opacity-90">{getScoreMessage()}</p>
            </div>
            
            <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-6 backdrop-blur-md">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-3xl font-bold text-yellow-300">{score}</div>
                  <div className="text-sm opacity-80">Final Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-yellow-300">100%</div>
                  <div className="text-sm opacity-80">Cycle Complete</div>
                </div>
              </div>
            </div>

            <button
              onClick={resetGame}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <RotateCcw className="w-5 h-5 inline mr-2" />
              Play Again
            </button>
          </div>
        </div>

        {/* Educational Summary */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Water Cycle Summary</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {waterCycleSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="bg-gradient-to-br from-blue-50 to-green-50 p-4 rounded-xl border border-blue-200">
                  <div className="flex items-center mb-3">
                    <div className={`p-2 rounded-lg ${step.bgColor} mr-3`}>
                      <Icon className={`w-6 h-6 ${step.color}`} />
                    </div>
                    <div className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{step.name}</h4>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-white bg-opacity-10"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Interactive Water Cycle</h1>
            <p className="text-lg opacity-90">Follow the water's journey through nature!</p>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-90">Step</div>
            <div className="text-2xl font-bold">{currentStep + 1}/5</div>
            <div className="text-sm opacity-90">Score: {score}</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep) / waterCycleSteps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-6">
        {wrongClick && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-xl mb-4 animate-shake">
            <div className="flex items-center">
              <XCircle className="w-6 h-6 mr-3" />
              <span className="font-bold">Oops! That's not the right step.</span>
            </div>
          </div>
        )}
        
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200">
          <div className="flex items-center mb-4">
            <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold mr-4">
              {currentStep + 1}
            </div>
            <h2 className="text-xl font-bold text-gray-800">{waterCycleSteps[currentStep].name}</h2>
          </div>
          <p className="text-gray-700 mb-3 text-lg">{waterCycleSteps[currentStep].instruction}</p>
          {showHint && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg animate-pulse">
              <p className="text-yellow-800 font-semibold">Hint: {waterCycleSteps[currentStep].description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Scene */}
      <div className="relative bg-gradient-to-b from-blue-200 via-blue-100 to-green-200 rounded-3xl p-8 min-h-96 overflow-hidden border-4 border-blue-300 shadow-2xl">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-200 to-green-300 opacity-60"></div>
        
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Floating clouds animation */}
          <div className="absolute top-10 left-10 w-16 h-10 bg-white rounded-full opacity-60 animate-float"></div>
          <div className="absolute top-16 right-20 w-20 h-12 bg-white rounded-full opacity-50 animate-float-delayed"></div>
          <div className="absolute top-8 left-1/2 w-12 h-8 bg-white rounded-full opacity-70 animate-float"></div>
        </div>

        {/* Water cycle elements */}
        {waterCycleSteps.map((step, index) => {
          const Icon = step.icon;
          const isCurrentStep = index === currentStep;
          const isActive = animationActive === step.id;
          
          return (
            <button
              key={step.id}
              onClick={() => handleStepClick(step.id, index)}
              className={`absolute transform transition-all duration-300 ${
                isCurrentStep 
                  ? 'scale-125 animate-bounce shadow-2xl ring-4 ring-blue-400 ring-opacity-60' 
                  : 'scale-100 hover:scale-110 shadow-lg'
              } ${
                isActive ? 'animate-spin' : ''
              }`}
              style={step.position}
            >
              <div className={`w-20 h-20 ${step.bgColor} rounded-full flex items-center justify-center border-4 ${
                isCurrentStep ? 'border-blue-500' : 'border-white'
              } ${
                isActive ? 'bg-gradient-to-r from-yellow-300 to-orange-300' : ''
              }`}>
                <Icon className={`w-10 h-10 ${isActive ? 'text-white' : step.color}`} />
              </div>
              
              {/* Step number badge */}
              <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                isCurrentStep ? 'bg-blue-500 text-white' : 'bg-gray-400 text-white'
              }`}>
                {index + 1}
              </div>
              
              {/* Glowing effect for current step */}
              {isCurrentStep && (
                <div className="absolute inset-0 rounded-full bg-blue-400 opacity-30 animate-ping"></div>
              )}
            </button>
          );
        })}

        {/* Animated water droplets */}
        {animationActive === 'evaporation' && (
          <div className="absolute bottom-20 left-24">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce opacity-70"></div>
            <div className="w-1 h-1 bg-blue-300 rounded-full animate-bounce delay-75 ml-2"></div>
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce delay-150 ml-4"></div>
          </div>
        )}

        {/* Animated rain */}
        {animationActive === 'precipitation' && (
          <div className="absolute top-32 right-32">
            <div className="w-px h-8 bg-blue-500 animate-pulse opacity-80"></div>
            <div className="w-px h-6 bg-blue-400 animate-pulse delay-75 ml-1"></div>
            <div className="w-px h-10 bg-blue-600 animate-pulse delay-150 ml-2"></div>
          </div>
        )}

        {/* Success checkmark */}
        {animationActive && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <CheckCircle className="w-16 h-16 text-green-500 animate-bounce" />
          </div>
        )}

        {/* SPLASH EFFECTS */}
        {showSplash && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Main Splash Animation */}
            <div className={`relative ${
              splashType === 'sun' ? 'animate-sun-splash' :
              splashType === 'evaporation' ? 'animate-water-splash' :
              splashType === 'condensation' ? 'animate-cloud-splash' :
              splashType === 'precipitation' ? 'animate-rain-splash' :
              'animate-mountain-splash'
            }`}>
              
              {/* Sun Splash */}
              {splashType === 'sun' && (
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full animate-ping opacity-75"></div>
                  <div className="absolute inset-0 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-4 w-24 h-24 bg-white rounded-full opacity-80 animate-spin-slow"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-bounce">☀️</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-yellow-600 animate-bounce">
                    Solar Power!
                  </div>
                  {/* Sun rays */}
                  <div className="absolute inset-0 animate-spin-slow">
                    <div className="absolute top-0 left-1/2 w-1 h-8 bg-yellow-400 transform -translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-1/2 w-1 h-8 bg-yellow-400 transform -translate-x-1/2"></div>
                    <div className="absolute left-0 top-1/2 w-8 h-1 bg-yellow-400 transform -translate-y-1/2"></div>
                    <div className="absolute right-0 top-1/2 w-8 h-1 bg-yellow-400 transform -translate-y-1/2"></div>
                  </div>
                </div>
              )}

              {/* Water Splash */}
              {splashType === 'evaporation' && (
                <div className="relative">
                  <div className="w-40 h-40 bg-gradient-to-r from-blue-300 to-cyan-400 rounded-full animate-ping opacity-60"></div>
                  <div className="absolute inset-2 w-36 h-36 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-bounce">🌊</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-blue-600 animate-bounce">
                    Evaporation!
                  </div>
                  {/* Water droplets rising */}
                  <div className="absolute inset-0">
                    <div className="absolute top-4 left-8 w-2 h-2 bg-blue-300 rounded-full animate-float opacity-80"></div>
                    <div className="absolute top-6 right-8 w-1 h-1 bg-blue-400 rounded-full animate-float-delayed opacity-80"></div>
                    <div className="absolute top-2 left-1/2 w-1 h-1 bg-cyan-400 rounded-full animate-bounce opacity-80"></div>
                    <div className="absolute top-8 right-12 w-2 h-2 bg-blue-500 rounded-full animate-float opacity-80"></div>
                  </div>
                </div>
              )}

              {/* Cloud Splash */}
              {splashType === 'condensation' && (
                <div className="relative">
                  <div className="w-48 h-32 bg-gradient-to-r from-gray-200 to-white rounded-full animate-pulse opacity-90"></div>
                  <div className="absolute inset-4 w-40 h-24 bg-gradient-to-r from-gray-300 to-gray-100 rounded-full animate-bounce"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-bounce">☁️</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-gray-600 animate-bounce">
                    Cloud Formation!
                  </div>
                  {/* Multiple smaller clouds */}
                  <div className="absolute -top-4 -left-8 w-12 h-8 bg-white rounded-full animate-float opacity-70"></div>
                  <div className="absolute -top-6 -right-6 w-8 h-6 bg-gray-200 rounded-full animate-float-delayed opacity-70"></div>
                  <div className="absolute -bottom-2 -left-4 w-10 h-6 bg-white rounded-full animate-bounce opacity-70"></div>
                </div>
              )}

              {/* Rain Splash */}
              {splashType === 'precipitation' && (
                <div className="relative">
                  <div className="w-44 h-44 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full animate-ping opacity-50"></div>
                  <div className="absolute inset-2 w-40 h-40 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-bounce">🌧️</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-blue-700 animate-bounce">
                    It's Raining!
                  </div>
                  {/* Rain drops */}
                  <div className="absolute inset-0">
                    <div className="absolute top-8 left-4 w-0.5 h-8 bg-blue-400 animate-pulse opacity-80"></div>
                    <div className="absolute top-6 left-12 w-0.5 h-10 bg-blue-500 animate-pulse delay-75 opacity-80"></div>
                    <div className="absolute top-4 right-8 w-0.5 h-6 bg-indigo-400 animate-pulse delay-150 opacity-80"></div>
                    <div className="absolute top-10 right-4 w-0.5 h-8 bg-blue-600 animate-pulse delay-300 opacity-80"></div>
                    <div className="absolute top-8 left-1/2 w-0.5 h-12 bg-blue-500 animate-pulse delay-450 opacity-80"></div>
                  </div>
                </div>
              )}

              {/* Mountain/Collection Splash */}
              {splashType === 'collection' && (
                <div className="relative">
                  <div className="w-40 h-40 bg-gradient-to-r from-green-300 to-blue-300 rounded-full animate-ping opacity-60"></div>
                  <div className="absolute inset-2 w-36 h-36 bg-gradient-to-r from-green-400 to-blue-400 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-bounce">🏔️</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-green-700 animate-bounce">
                    Water Collected!
                  </div>
                  {/* Water streams flowing down */}
                  <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-4 w-1 h-16 bg-gradient-to-b from-transparent to-blue-500 animate-pulse opacity-80"></div>
                    <div className="absolute top-1/2 right-4 w-1 h-16 bg-gradient-to-b from-transparent to-blue-400 animate-pulse delay-75 opacity-80"></div>
                    <div className="absolute top-1/2 left-1/2 w-1 h-20 bg-gradient-to-b from-transparent to-cyan-500 animate-pulse delay-150 opacity-80"></div>
                  </div>
                </div>
              )}

              {/* Sparkle effects */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-2 left-2 text-yellow-300 animate-ping">✨</div>
                <div className="absolute top-4 right-8 text-yellow-300 animate-ping delay-75">⭐</div>
                <div className="absolute bottom-4 left-8 text-yellow-300 animate-ping delay-150">✨</div>
                <div className="absolute bottom-2 right-2 text-yellow-300 animate-ping delay-300">⭐</div>
              </div>
            </div>

            {/* Success message overlay */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg animate-bounce">
              <Star className="w-6 h-6 inline mr-2" />
              <span className="font-bold text-lg">Perfect! +20 Points</span>
            </div>
          </div>
        )}
      </div>

      {/* Step indicators */}
      <div className="mt-6 flex justify-center space-x-4">
        {waterCycleSteps.map((step, index) => (
          <div key={step.id} className={`flex flex-col items-center p-3 rounded-lg ${
            index <= currentStep ? 'bg-green-100 border-green-300' : 'bg-gray-100 border-gray-300'
          } border-2 transition-all duration-300`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              index < currentStep ? 'bg-green-500 text-white' : 
              index === currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              {index < currentStep ? <CheckCircle className="w-5 h-5" /> : index + 1}
            </div>
            <span className="text-xs mt-1 font-semibold text-center">{step.name}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes sun-splash {
          0% { transform: scale(0) rotate(0deg); opacity: 0; }
          25% { transform: scale(1.2) rotate(90deg); opacity: 1; }
          50% { transform: scale(1) rotate(180deg); opacity: 1; }
          75% { transform: scale(1.1) rotate(270deg); opacity: 1; }
          100% { transform: scale(0.9) rotate(360deg); opacity: 0.8; }
        }
        @keyframes water-splash {
          0% { transform: scale(0) rotate(0deg); opacity: 0; }
          25% { transform: scale(1.3) rotate(5deg); opacity: 1; }
          50% { transform: scale(1) rotate(-5deg); opacity: 1; }
          75% { transform: scale(1.2) rotate(3deg); opacity: 1; }
          100% { transform: scale(0.8) rotate(0deg); opacity: 0.7; }
        }
        @keyframes cloud-splash {
          0% { transform: scale(0) translateY(20px); opacity: 0; }
          25% { transform: scale(1.2) translateY(-10px); opacity: 1; }
          50% { transform: scale(1) translateY(0px); opacity: 1; }
          75% { transform: scale(1.1) translateY(-5px); opacity: 1; }
          100% { transform: scale(0.9) translateY(0px); opacity: 0.8; }
        }
        @keyframes rain-splash {
          0% { transform: scale(0) translateY(-20px); opacity: 0; }
          25% { transform: scale(1.3) translateY(5px); opacity: 1; }
          50% { transform: scale(1) translateY(0px); opacity: 1; }
          75% { transform: scale(1.2) translateY(3px); opacity: 1; }
          100% { transform: scale(0.8) translateY(10px); opacity: 0.7; }
        }
        @keyframes mountain-splash {
          0% { transform: scale(0) translateY(10px); opacity: 0; }
          25% { transform: scale(1.2) translateY(-5px); opacity: 1; }
          50% { transform: scale(1) translateY(0px); opacity: 1; }
          75% { transform: scale(1.1) translateY(-2px); opacity: 1; }
          100% { transform: scale(0.9) translateY(0px); opacity: 0.8; }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        .animate-sun-splash {
          animation: sun-splash 2s ease-out;
        }
        .animate-water-splash {
          animation: water-splash 2s ease-out;
        }
        .animate-cloud-splash {
          animation: cloud-splash 2s ease-out;
        }
        .animate-rain-splash {
          animation: rain-splash 2s ease-out;
        }
        .animate-mountain-splash {
          animation: mountain-splash 2s ease-out;
        }
        .animate-spin-slow {
          animation: spin 4s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default WaterCycleGame;