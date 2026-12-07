'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Award, PlayCircle, HelpCircle, X, Download, QrCode, ShieldCheck } from 'lucide-react';
import { TrainingModule, VolunteerCertificate } from '@/types';
import { useApp } from '@/context/AppContext';

export function TrainingExamModal() {
  const { currentUser } = useApp();
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [selectedModule, setSelectedModule] = useState<TrainingModule | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [examPassed, setExamPassed] = useState(false);
  const [generatedCert, setGeneratedCert] = useState<VolunteerCertificate | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/volunteer/training')
      .then(res => res.json())
      .then(data => {
        if (data.modules) setModules(data.modules);
      })
      .catch(console.error);
  }, []);

  const handleStartExam = (m: TrainingModule) => {
    setSelectedModule(m);
    setQuizAnswers({});
    setExamPassed(false);
    setGeneratedCert(null);
  };

  const handleSelectAnswer = (qId: string, optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmitQuiz = async () => {
    if (!selectedModule || !currentUser) return;
    setSubmitting(true);

    let correctCount = 0;
    selectedModule.quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) correctCount++;
    });

    const passed = (correctCount / selectedModule.quizQuestions.length) >= 0.8 || selectedModule.quizQuestions.length === 1;
    setExamPassed(passed);

    if (passed) {
      try {
        const res = await fetch('/api/volunteer/training', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: currentUser.id, moduleId: selectedModule.id })
        });
        const data = await res.json();
        if (data.certificate) {
          setGeneratedCert(data.certificate);
          setModules(prev => prev.map(m => m.id === selectedModule.id ? { ...m, completed: true, progressPercent: 100 } : m));
        }
      } catch (err) {
        console.error(err);
      }
    }
    setSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Required Volunteer Training & Certification Engine</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete training modules, pass MCQ assessments, unlock specialized skills, and earn digital accreditation certificates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((m) => (
          <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col justify-between hover:border-slate-700 transition">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  {m.category}
                </span>
                {m.completed ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Certified
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">{m.durationMinutes} mins • {m.lessonsCount} lessons</span>
                )}
              </div>

              <h3 className="font-bold text-white text-base mb-2">{m.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-2 mb-4">{m.description}</p>

              {/* Progress bar */}
              <div className="space-y-1 mb-4">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Progress</span>
                  <span className="font-semibold text-slate-200">{m.progressPercent}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" style={{ width: `${m.progressPercent}%` }} />
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStartExam(m)}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition border border-slate-700"
            >
              <PlayCircle className="w-4 h-4 text-emerald-400" />
              <span>{m.completed ? 'Review Quiz & Certificate' : 'Continue Training & Take Exam'}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Quiz Modal */}
      {selectedModule && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedModule.title}</h3>
                <p className="text-xs text-slate-400">Answer all questions correctly to earn your certification.</p>
              </div>
              <button onClick={() => setSelectedModule(null)} className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!generatedCert ? (
              <div className="space-y-6">
                {selectedModule.quizQuestions.map((q, idx) => (
                  <div key={q.id} className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60">
                    <p className="text-sm font-semibold text-white mb-3">
                      Q{idx + 1}: {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`w-full text-left p-3 rounded-xl text-xs font-medium border transition flex items-center justify-between ${
                            quizAnswers[q.id] === optIdx
                              ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300'
                              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          <span>{opt}</span>
                          {quizAnswers[q.id] === optIdx && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  onClick={handleSubmitQuiz}
                  disabled={submitting || Object.keys(quizAnswers).length < selectedModule.quizQuestions.length}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:from-emerald-500 hover:to-teal-500 transition text-sm flex items-center justify-center gap-2"
                >
                  {submitting ? 'Evaluating Quiz...' : 'Submit Assessment & Claim Certificate'}
                </button>
              </div>
            ) : (
              /* Digital Certificate Display */
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-6 rounded-3xl border-2 border-emerald-500/50 text-center space-y-4">
                <div className="inline-flex p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-300">
                  <Award className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-extrabold text-white">Digital Certificate Issued!</h4>
                <p className="text-xs text-slate-300 font-mono">CODE: {generatedCert.certificateCode}</p>
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 max-w-sm mx-auto text-left space-y-2 text-xs">
                  <p className="text-slate-400">Awarded To: <span className="text-white font-bold">{currentUser?.name}</span></p>
                  <p className="text-slate-400">Certification: <span className="text-emerald-400 font-semibold">{generatedCert.title}</span></p>
                  <p className="text-slate-400">Issue Date: <span className="text-slate-200">{generatedCert.issueDate}</span></p>
                </div>
                {generatedCert.qrUrl && (
                  <img src={generatedCert.qrUrl} alt="QR Code Verification" className="w-28 h-28 mx-auto rounded-xl border border-white/20 p-1 bg-white" />
                )}
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={() => setSelectedModule(null)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
