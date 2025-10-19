import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  country: string;
  folklore: string;
}

const CulturalQuiz: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "According to Japanese mythology, what is Mount Fuji home to?",
      options: [
        "A dragon king",
        "Konohanasakuya-hime, goddess of volcanoes",
        "A giant turtle",
        "The sun god Amaterasu"
      ],
      correct: 1,
      explanation: "Mount Fuji is home to Konohanasakuya-hime, the goddess of Mount Fuji and all volcanoes.",
      country: "Japan",
      folklore: "The mountain was created in a single night by a goddess who descended from heaven."
    },
    {
      id: 2,
      question: "What is the Terracotta Army said to be imbued with?",
      options: [
        "Magic spells",
        "The spirits of real soldiers",
        "Ancient curses",
        "Dragon blood"
      ],
      correct: 1,
      explanation: "The terracotta warriors are said to be imbued with the spirits of real soldiers.",
      country: "China",
      folklore: "Emperor Qin Shi Huang created this army to protect him in the afterlife."
    },
    {
      id: 3,
      question: "What is Ha Long Bay said to have been created by?",
      options: [
        "A giant earthquake",
        "Dragons descending from heaven",
        "Volcanic activity",
        "Ancient magic"
      ],
      correct: 1,
      explanation: "Ha Long Bay is said to have been created when dragons descended from heaven to help the Vietnamese fight invaders.",
      country: "Vietnam",
      folklore: "The dragons spat out jewels and jade that became the islands and islets."
    },
    {
      id: 4,
      question: "What is Osorezan known as in Japanese folklore?",
      options: [
        "Mountain of Joy",
        "Mountain of Dread",
        "Mountain of Wisdom",
        "Mountain of Light"
      ],
      correct: 1,
      explanation: "Osorezan means 'Mountain of Dread' and is believed to be the gateway to the Japanese underworld.",
      country: "Japan",
      folklore: "The souls of the dead gather here before crossing to the other side."
    },
    {
      id: 5,
      question: "What is the Emerald Buddha said to bring to Thailand?",
      options: [
        "Good weather",
        "Prosperity and protection",
        "Long life",
        "Wisdom"
      ],
      correct: 1,
      explanation: "The Emerald Buddha is said to bring prosperity and protection to the kingdom.",
      country: "Thailand",
      folklore: "Only the king is allowed to touch the sacred statue."
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
      (window as any).playSuccessSound?.();
    } else {
      (window as any).playClickSound?.();
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
      (window as any).playMysticalSound?.();
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizComplete(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return "🏆 Cultural Master!";
    if (percentage >= 60) return "🌟 Folklore Expert!";
    if (percentage >= 40) return "📚 Learning Well!";
    return "🌱 Keep Exploring!";
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3000,
          padding: '20px'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '20px',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '80vh',
            overflow: 'hidden',
            color: 'white',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h2 style={{ margin: 0, fontSize: '24px' }}>
              {quizComplete ? '🎉 Quiz Complete!' : '🧠 Cultural Knowledge Quiz'}
            </h2>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div style={{ padding: '30px', maxHeight: '60vh', overflowY: 'auto' }}>
            {!quizComplete ? (
              <>
                {/* Progress */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>Score: {score}</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <motion.div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(90deg, #4CAF50, #45a049)',
                        borderRadius: '4px'
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <div style={{ marginBottom: '30px' }}>
                  <h3 style={{ marginBottom: '20px', fontSize: '20px', lineHeight: '1.4' }}>
                    {questions[currentQuestion].question}
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {questions[currentQuestion].options.map((option, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={selectedAnswer !== null}
                        whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                        whileTap={{ scale: selectedAnswer === null ? 0.98 : 1 }}
                        style={{
                          padding: '15px 20px',
                          border: 'none',
                          borderRadius: '10px',
                          background: selectedAnswer === index
                            ? index === questions[currentQuestion].correct
                              ? 'linear-gradient(135deg, #4CAF50, #45a049)'
                              : 'linear-gradient(135deg, #f44336, #da190b)'
                            : 'rgba(255, 255, 255, 0.1)',
                          color: 'white',
                          cursor: selectedAnswer === null ? 'pointer' : 'default',
                          fontSize: '16px',
                          textAlign: 'left',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Result */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      padding: '20px',
                      borderRadius: '10px',
                      marginBottom: '20px'
                    }}
                  >
                    <h4 style={{ margin: '0 0 10px 0', color: selectedAnswer === questions[currentQuestion].correct ? '#4CAF50' : '#f44336' }}>
                      {selectedAnswer === questions[currentQuestion].correct ? '✅ Correct!' : '❌ Incorrect'}
                    </h4>
                    <p style={{ margin: '0 0 10px 0', fontSize: '14px' }}>
                      {questions[currentQuestion].explanation}
                    </p>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>
                      <strong>{questions[currentQuestion].country} Folklore:</strong> {questions[currentQuestion].folklore}
                    </div>
                  </motion.div>
                )}

                {/* Next Button */}
                {showResult && (
                  <motion.button
                    onClick={handleNext}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: '100%',
                      padding: '15px',
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                      border: 'none',
                      borderRadius: '10px',
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                  </motion.button>
                )}
              </>
            ) : (
              /* Quiz Complete */
              <div style={{ textAlign: 'center' }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', damping: 10 }}
                  style={{ fontSize: '60px', marginBottom: '20px' }}
                >
                  {score === questions.length ? '🏆' : score >= questions.length * 0.8 ? '🌟' : '📚'}
                </motion.div>
                
                <h3 style={{ marginBottom: '20px', fontSize: '28px' }}>
                  {getScoreMessage()}
                </h3>
                
                <div style={{ marginBottom: '30px' }}>
                  <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '10px' }}>
                    {score}/{questions.length}
                  </div>
                  <div style={{ fontSize: '18px', opacity: 0.8 }}>
                    {Math.round((score / questions.length) * 100)}% Correct
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                  <motion.button
                    onClick={handleRestart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                      border: 'none',
                      borderRadius: '25px',
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <RotateCcw size={16} />
                    Try Again
                  </motion.button>
                  
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                      border: 'none',
                      borderRadius: '25px',
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CulturalQuiz;
