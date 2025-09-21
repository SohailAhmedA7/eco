import React, { useState, useEffect } from 'react';
import { TreePine, Recycle, Zap, Droplets, Award, RefreshCw, CheckCircle, XCircle, Star, Brain } from 'lucide-react';

const EnvironmentalGame = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(true);

  const questions = [
    {
      id: 1,
      question: "What percentage of Earth's water is freshwater available for drinking?",
      options: ["30%", "10%", "3%", "1%"],
      correct: 2,
      explanation: "Only about 3% of Earth's water is freshwater, and most of it is frozen in ice caps!",
      category: "water",
      difficulty: "medium"
    },
    {
      id: 2,
      question: "Which gas is most responsible for global warming?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
      correct: 1,
      explanation: "Carbon dioxide (CO2) traps heat in our atmosphere, causing global temperatures to rise.",
      category: "climate",
      difficulty: "easy"
    },
    {
      id: 3,
      question: "How long does it take for a plastic bottle to decompose in nature?",
      options: ["10 years", "50 years", "450 years", "1000 years"],
      correct: 2,
      explanation: "Plastic bottles take about 450 years to decompose! That's why recycling is so important.",
      category: "waste",
      difficulty: "hard"
    },
    {
      id: 4,
      question: "Which renewable energy source is most widely used worldwide?",
      options: ["Solar", "Wind", "Hydroelectric", "Geothermal"],
      correct: 2,
      explanation: "Hydroelectric power generates the most renewable energy globally by using flowing water.",
      category: "energy",
      difficulty: "medium"
    },
    {
      id: 5,
      question: "What is the main cause of deforestation?",
      options: ["Natural disasters", "Agriculture", "Urban development", "Mining"],
      correct: 1,
      explanation: "Agriculture, especially cattle ranching and palm oil plantations, causes most deforestation.",
      category: "forests",
      difficulty: "medium"
    },
    {
      id: 6,
      question: "Which of these actions saves the most energy at home?",
      options: ["Unplugging devices", "Using LED bulbs", "Adjusting thermostat by 2°C", "Taking shorter showers"],
      correct: 2,
      explanation: "Adjusting your thermostat by just 2°C can save 10-20% on heating and cooling costs!",
      category: "energy",
      difficulty: "hard"
    },
    {
      id: 7,
      question: "How much of the ocean have humans explored?",
      options: ["80%", "50%", "20%", "Less than 5%"],
      correct: 3,
      explanation: "We've explored less than 5% of our oceans! There's so much more to discover and protect.",
      category: "oceans",
      difficulty: "easy"
    },
    {
      id: 8,
      question: "What happens if global temperatures rise by 2°C?",
      options: ["Nothing major", "Slightly warmer weather", "Severe climate impacts", "Ice age begins"],
      correct: 2,
      explanation: "A 2°C rise would cause severe floods, droughts, and threaten food security worldwide.",
      category: "climate",
      difficulty: "hard"
    },
    {
      id: 9,
      question: "Which transportation method produces the least CO2 per person?",
      options: ["Car", "Airplane", "Train", "Bus"],
      correct: 2,
      explanation: "Trains are the most efficient for long distances, producing the least CO2 per passenger!",
      category: "transport",
      difficulty: "medium"
    },
    {
      id: 10,
      question: "How many trees does one person need to plant to offset their annual CO2?",
      options: ["5 trees", "15 trees", "50 trees", "100 trees"],
      correct: 1,
      explanation: "About 15 trees per year can offset the average person's CO2 emissions. Start planting!",
      category: "forests",
      difficulty: "medium"
    }
  ];

  // Timer effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined = undefined;
    if (isActive && timeLeft > 0 && !showResult && !gameCompleted) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeOut();
    }
    return () => {
      if (interval !== undefined) clearInterval(interval);
    };
  }, [isActive, timeLeft, showResult, gameCompleted]);

  const handleTimeOut = () => {
    setShowResult(true);
    setIsActive(false);
  };

  const handleAnswerClick = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    setIsActive(false);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
      setIsActive(true);
    } else {
      setGameCompleted(true);
    }
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameCompleted(false);
    setTimeLeft(30);
    setIsActive(true);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return "🌟 Eco Champion! You're an environmental expert!";
    if (percentage >= 70) return "🌱 Green Guardian! Great environmental knowledge!";
    if (percentage >= 50) return "🌿 Nature Friend! Keep learning about our planet!";
    return "🌍 Earth Explorer! There's more to discover about the environment!";
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'water': return <Droplets className="w-5 h-5 text-blue-500" />;
      case 'energy': return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'waste': return <Recycle className="w-5 h-5 text-green-500" />;
      case 'forests': return <TreePine className="w-5 h-5 text-green-600" />;
      default: return <Brain className="w-5 h-5 text-purple-500" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (gameCompleted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
          <div className="mb-6">
            <Award className="w-20 h-20 mx-auto mb-4 text-yellow-300" />
            <h1 className="text-4xl font-bold mb-2">Game Complete!</h1>
            <p className="text-xl opacity-90">{getScoreMessage()}</p>
          </div>
          
          <div className="bg-white bg-opacity-20 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-3xl font-bold text-yellow-300">{score}</div>
                <div className="text-sm opacity-80">Correct Answers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">{Math.round((score/questions.length)*100)}%</div>
                <div className="text-sm opacity-80">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">{questions.length - score}</div>
                <div className="text-sm opacity-80">To Review</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={restartGame}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors duration-300 mr-4"
            >
              <RefreshCw className="w-5 h-5 inline mr-2" />
              Play Again
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">🧠 Learning Summary</h3>
          {questions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(q.category)}
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getDifficultyColor(q.difficulty)}`}>
                    {q.difficulty.toUpperCase()}
                  </span>
                </div>
                <div className="text-sm text-gray-500">Question {index + 1}</div>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">{q.question}</h4>
              <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                💡 <strong>Learn:</strong> {q.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              {getCategoryIcon(currentQ.category)}
            </div>
            <div>
              <h1 className="text-2xl font-bold">Environmental Learning Game</h1>
              <p className="text-sm opacity-90">Learn while you play!</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-90">Question</div>
            <div className="text-2xl font-bold">{currentQuestion + 1}/{questions.length}</div>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="bg-white bg-opacity-20 px-3 py-1 rounded-full">
            <span className="text-sm font-semibold">Score: {score}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getDifficultyColor(currentQ.difficulty)}`}>
              {currentQ.difficulty.toUpperCase()}
            </span>
            <div className={`px-3 py-1 rounded-full font-bold ${timeLeft <= 10 ? 'bg-red-500 animate-pulse' : 'bg-white bg-opacity-20'}`}>
              ⏱️ {timeLeft}s
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
          {currentQ.question}
        </h2>
        
        <div className="grid gap-4">
          {currentQ.options.map((option, index) => {
            let buttonClass = "p-4 text-left rounded-xl border-2 transition-all duration-300 font-semibold ";
            
            if (showResult) {
              if (index === currentQ.correct) {
                buttonClass += "bg-green-100 border-green-500 text-green-800";
              } else if (index === selectedAnswer && index !== currentQ.correct) {
                buttonClass += "bg-red-100 border-red-500 text-red-800";
              } else {
                buttonClass += "bg-gray-100 border-gray-300 text-gray-600";
              }
            } else {
              buttonClass += "bg-gray-50 border-gray-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800 cursor-pointer transform hover:scale-105";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerClick(index)}
                className={buttonClass}
                disabled={showResult}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showResult && (
                    <span>
                      {index === currentQ.correct && <CheckCircle className="w-6 h-6 text-green-600" />}
                      {index === selectedAnswer && index !== currentQ.correct && <XCircle className="w-6 h-6 text-red-600" />}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Section */}
      {showResult && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            {selectedAnswer === currentQ.correct ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <XCircle className="w-8 h-8 text-red-500" />
            )}
            <h3 className={`text-xl font-bold ${selectedAnswer === currentQ.correct ? 'text-green-800' : 'text-red-800'}`}>
              {selectedAnswer === currentQ.correct ? 'Correct! 🎉' : timeLeft === 0 ? 'Time\'s Up! ⏰' : 'Not quite right! 🤔'}
            </h3>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg mb-4">
            <p className="text-gray-700">
              <strong>💡 Learn:</strong> {currentQ.explanation}
            </p>
          </div>
          
          <button
            onClick={handleNextQuestion}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:from-green-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Game'} →
          </button>
        </div>
      )}
    </div>
  );
};

export default EnvironmentalGame;