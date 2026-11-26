import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { quizQuestions } from '../../data/quizQuestions';
import { saveQuizScore } from '../../services/storage';

export default function QuizPage() {
  const [selectedTopic, setSelectedTopic] = useState<'all' | 'strips' | 'goal-stack' | 'ucs'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const filteredQuestions =
    selectedTopic === 'all'
      ? quizQuestions
      : quizQuestions.filter((q) => q.topic === selectedTopic);

  const currentQ = filteredQuestions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setAnsweredCount((prev) => prev + 1);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < filteredQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      saveQuizScore(selectedTopic, score + (selectedOption === currentQ.correctIndex ? 1 : 0));
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setAnsweredCount(0);
    setIsFinished(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-2.5">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">AI Planning Quiz & Practice</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Test your understanding of STRIPS, Goal-Stack, and UCS</p>
          </div>
        </div>
      </div>

      {/* Topic Filter */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'strips', 'goal-stack', 'ucs'] as const).map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelectedTopic(t);
              handleRestart();
            }}
            className={`px-4 py-1.5 text-xs font-bold rounded-xl border transition ${
              selectedTopic === t
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700'
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Quiz Box */}
      {!isFinished ? (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 max-w-2xl">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-3 border-b dark:border-slate-700">
            <span>Question {currentIdx + 1} of {filteredQuestions.length}</span>
            <span className="font-semibold text-purple-600 dark:text-purple-400">Score: {score}</span>
          </div>

          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-6">
            {currentQ.question}
          </h3>

          <div className="space-y-3 mb-6">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let style = 'bg-slate-50 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-gray-200';
              if (selectedOption !== null) {
                if (isCorrect) {
                  style = 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-semibold';
                } else if (isSelected) {
                  style = 'bg-rose-50 dark:bg-rose-900/30 border-rose-500 text-rose-800 dark:text-rose-300';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-xl border text-sm text-left transition flex items-center justify-between ${style}`}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                  {selectedOption !== null && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/40 rounded-xl mb-6 text-xs text-purple-800 dark:text-purple-300">
              <span className="font-bold block mb-1">Explanation:</span>
              {currentQ.explanation}
            </div>
          )}

          {selectedOption !== null && (
            <button
              onClick={handleNext}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              {currentIdx < filteredQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'} <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 max-w-md text-center space-y-4">
          <div className="inline-flex p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-full text-yellow-600 dark:text-yellow-400">
            <Trophy className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Quiz Completed!</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            You scored <strong className="text-purple-600 dark:text-purple-400 text-lg">{score}</strong> out of {filteredQuestions.length} ({Math.round((score / filteredQuestions.length) * 100)}%)
          </p>

          <button
            onClick={handleRestart}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Retry Quiz
          </button>
        </div>
      )}
    </div>
  );
}
