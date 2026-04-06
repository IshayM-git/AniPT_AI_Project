
import React, { useState, useEffect } from 'react';
import { Question, QuestionType, AnswerValue } from '../types';

interface QuestionCardProps {
  question: Question;
  currentAnswer?: AnswerValue;
  onAnswer: (value: AnswerValue) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, currentAnswer, onAnswer }) => {
  const [selected, setSelected] = useState<string | string[]>(currentAnswer?.selected || (question.type === QuestionType.MULTIPLE ? [] : ''));
  const [otherText, setOtherText] = useState(currentAnswer?.other || '');

  useEffect(() => {
    setSelected(currentAnswer?.selected || (question.type === QuestionType.MULTIPLE ? [] : ''));
    setOtherText(currentAnswer?.other || '');
  }, [question.id, currentAnswer]);

  const handleToggle = (val: string) => {
    if (question.type === QuestionType.SINGLE) {
      setSelected(val);
      onAnswer({ selected: val, other: otherText });
    } else {
      const currentSelected = Array.isArray(selected) ? selected : [];
      let nextSelected: string[];
      
      if (currentSelected.includes(val)) {
        nextSelected = currentSelected.filter(v => v !== val);
      } else {
        if (question.maxSelection && currentSelected.length >= question.maxSelection) {
          return; // Max reached
        }
        nextSelected = [...currentSelected, val];
      }
      setSelected(nextSelected);
      onAnswer({ selected: nextSelected, other: otherText });
    }
  };

  const handleOtherChange = (text: string) => {
    setOtherText(text);
    onAnswer({ selected, other: text });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{question.title}</h2>
      {question.subtitle && (
        <p className="text-slate-500 mb-6 text-sm">{question.subtitle}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {question.options?.map((opt) => {
          const isSelected = Array.isArray(selected) ? selected.includes(opt.value) : selected === opt.value;
          const isRecommended = question.id === 'tutoring_mode' && opt.value === 'enabled';
          
          let buttonClass = `flex items-center p-4 rounded-xl border-2 text-right transition-all duration-200 `;
          
          if (isRecommended) {
            buttonClass += isSelected 
              ? 'border-green-600 bg-green-50 text-green-700 shadow-md transform scale-[1.02]' 
              : 'border-green-100 hover:border-green-300 bg-white text-green-700';
          } else {
            buttonClass += isSelected 
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md transform scale-[1.02]' 
              : 'border-slate-100 hover:border-slate-300 bg-white text-slate-700';
          }

          return (
            <button
              key={opt.value}
              onClick={() => handleToggle(opt.value)}
              className={buttonClass}
            >
              <span className="text-2xl ml-3">
                {opt.emoji}
                {isRecommended && <span className="mr-1">✅</span>}
              </span>
              <span className="font-semibold">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {question.hasOther && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-600 mb-2">אחר:</label>
          <input
            type="text"
            value={otherText}
            onChange={(e) => handleOtherChange(e.target.value)}
            placeholder={question.otherPlaceholder || "הקלד כאן..."}
            className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
