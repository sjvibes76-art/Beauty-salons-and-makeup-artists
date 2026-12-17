import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Printer, Sparkles, CheckSquare, Square } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  QUIZ_RESULTS,
  BRIDAL_TIMELINE_STEPS,
} from '../data/salonData';
import { computeQuizRecommendation, QuizCategoryKey } from '../utils/salonLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ToolsPage() {
  const [answers, setAnswers] = useState<Record<string, QuizCategoryKey>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);

  const allAnswered = QUIZ_QUESTIONS.every((q) => Boolean(answers[q.id]));
  const resultKey = computeQuizRecommendation(answers);
  const recommendation = QUIZ_RESULTS[resultKey];

  const toggleChecklist = (timeframe: string) => {
    setCheckedSteps((prev) =>
      prev.includes(timeframe)
        ? prev.filter((item) => item !== timeframe)
        : [...prev, timeframe]
    );
  };

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Beauty Style Quiz */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Breadcrumbs items={[{ label: 'Beauty Tools & Quiz' }]} />
          <div className="space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Personalized Match
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Find Your Signature Look Quiz
            </h1>
            <p className="text-base text-[#7C6D68]">
              Answer three quick questions to discover your ideal hair color, skincare ritual, or makeup aesthetic.
            </p>
          </div>
        </div>

        <div className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-8">
          {QUIZ_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#2B1B17]">
                {idx + 1}. {q.question}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: opt.value }));
                        setQuizSubmitted(false);
                      }}
                      className={`text-left p-4 rounded-[14px] border text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#2B1B17] text-[#FBF4EE] border-[#2B1B17]'
                          : 'bg-[#FBF4EE] text-[#2F2421] border-[#2B1B17]/15 hover:bg-[#F1E4D8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setQuizSubmitted(true)}
              className="px-8 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] disabled:opacity-45 text-white text-sm font-medium cursor-pointer"
            >
              Reveal My Beauty Match
            </button>
            {!allAnswered && (
              <span className="text-xs text-[#7C6D68]">Select an answer for all 3 questions.</span>
            )}
          </div>

          {quizSubmitted && (
            <div className="rounded-[14px] bg-[#F1E4D8] border border-[#C2185B]/30 p-6 space-y-4">
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#C2185B] font-medium">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Your Recommended Ritual
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#2B1B17]">
                {recommendation.title}
              </h3>
              <p className="text-sm text-[#2F2421] leading-relaxed">{recommendation.summary}</p>
              <p className="text-xs text-[#7C6D68]">
                Recommended Lead Artist: <strong className="text-[#2B1B17]">{recommendation.recommendedStylist}</strong>
              </p>
              <div className="pt-1">
                <Link
                  to={`/book?service=${encodeURIComponent(recommendation.serviceId)}`}
                  className="inline-block px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
                >
                  Book This Recommended Service
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Printable Bridal Beauty Timeline */}
      <section id="timeline" className="py-14 bg-[#F1E4D8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                Wedding Planning Tool
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
                Bridal Beauty Timeline Checklist
              </h2>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] text-sm font-medium self-start sm:self-auto cursor-pointer no-print"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Checklist</span>
            </button>
          </div>

          <div className="rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 divide-y divide-[#2B1B17]/10">
            {BRIDAL_TIMELINE_STEPS.map((step) => {
              const isChecked = checkedSteps.includes(step.timeframe);
              return (
                <button
                  key={step.timeframe}
                  type="button"
                  onClick={() => toggleChecklist(step.timeframe)}
                  className="w-full text-left p-5 flex items-start gap-4 hover:bg-[#F1E4D8]/40 transition-colors cursor-pointer"
                >
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-[#C2185B] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Square className="w-5 h-5 text-[#7C6D68] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#C2185B]">
                      {step.timeframe}
                    </p>
                    <p className={`text-sm sm:text-base ${isChecked ? 'line-through text-[#7C6D68]' : 'text-[#2B1B17]'}`}>
                      {step.task}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
