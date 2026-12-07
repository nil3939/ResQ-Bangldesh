'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Award, PlayCircle, X } from 'lucide-react';
import { TrainingModule } from '@/types';
import { useApp } from '@/context/AppContext';

interface MicroTrainingGridProps {
  onOpenCertificateForModule: (moduleTitle: string) => void;
}

export function MicroTrainingGrid({ onOpenCertificateForModule }: MicroTrainingGridProps) {
  const { currentUser, login } = useApp();
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [activeQuizModule, setActiveQuizModule] = useState<TrainingModule | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch('/api/volunteer/training')
      .then(res => res.json())
      .then(data => {
        if (data.modules) setModules(data.modules);
      })
      .catch(console.error);
  }, []);

  const handleStartQuiz = (m: TrainingModule) => {
    setActiveQuizModule(m);
    setQuizAnswers({});
  };

  const handleCompleteQuiz = (m: TrainingModule) => {
    setModules(prev => prev.map(item => item.id === m.id ? { ...item, completed: true, progressPercent: 100 } : item));
    if (currentUser) {
      const updatedBadges = [...(currentUser.badges || [])];
      if (m.unlockedSkillBadge && !updatedBadges.includes(m.unlockedSkillBadge)) {
        updatedBadges.push(m.unlockedSkillBadge);
      }
      login({ ...currentUser, badges: updatedBadges });
    }
    setActiveQuizModule(null);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-1">Micro-training modules</h2>
      <p className="text-xs text-slate-600 mb-6">
        Complete a short module and pass the quiz to unlock a certification badge on your profile — no admin ID upload needed for these.
      </p>

      {/* Module Cards Matching Image 2 */}
      <div className="space-y-4">
        {modules.map((m) => (
          <div
            key={m.id}
            className="p-5 border border-slate-200 rounded-2xl bg-white shadow-2xs hover:border-slate-300 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">{m.title}</h3>
                {m.completed && (
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-semibold text-[11px] rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Completed
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600">{m.description}</p>
              {m.unlockedSkillBadge && (
                <span className="inline-block px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-[11px] rounded-full">
                  Unlocks: {m.unlockedSkillBadge}
                </span>
              )}
            </div>

            {/* Action buttons on right */}
            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {m.completed ? (
                <>
                  <button
                    onClick={() => onOpenCertificateForModule(m.title)}
                    className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold rounded-lg text-xs shadow-2xs transition flex items-center gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>Download certificate</span>
                  </button>
                  <button
                    onClick={() => handleStartQuiz(m)}
                    className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-lg text-xs transition"
                  >
                    Retake quiz
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleStartQuiz(m)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs shadow-sm transition"
                >
                  Start module & quiz
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quiz Modal */}
      {activeQuizModule && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 text-base">{activeQuizModule.title} Assessment</h3>
              <button onClick={() => setActiveQuizModule(null)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>

            <p className="text-xs text-slate-600">Answer the assessment question correctly to pass and claim your badge.</p>

            {activeQuizModule.quizQuestions.slice(0, 2).map((q, idx) => (
              <div key={q.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <p className="text-xs font-bold text-slate-800">Q{idx + 1}: {q.question}</p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                      className={`w-full text-left p-2.5 rounded-lg text-xs font-medium border transition ${
                        quizAnswers[q.id] === optIdx ? 'bg-amber-100 border-amber-400 text-amber-900 font-semibold' : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={() => handleCompleteQuiz(activeQuizModule)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-sm transition"
            >
              Submit Quiz & Unlock Badge
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
