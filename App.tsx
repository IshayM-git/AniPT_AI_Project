
import React, { useState, useEffect } from 'react';
import { AppScreen, Answer, AnswerValue } from './types';
import { QUESTIONS } from './constants';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import { generateEnhancedPrompt } from './services/geminiService';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.WELCOME);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [finalPrompt, setFinalPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyStatus, setCopyStatus] = useState('העתק את הפרומפט');

  const handleStart = () => setScreen(AppScreen.INSTRUCTIONS);
  const handleProceedToQuiz = () => setScreen(AppScreen.QUESTIONNAIRE);

  const handleAnswerChange = (val: AnswerValue) => {
    const qId = QUESTIONS[currentQuestionIndex].id;
    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== qId);
      return [...filtered, { questionId: qId, value: val }];
    });
  };

  const handleNext = async () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsGenerating(true);
      setScreen(AppScreen.RESULT);
      const prompt = await generateEnhancedPrompt(answers);
      setFinalPrompt(prompt);
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(finalPrompt);
    setCopyStatus('✅ הועתק בהצלחה!');
    setTimeout(() => setCopyStatus('העתק את הפרומפט'), 2000);
  };

  const handleReset = () => {
    setScreen(AppScreen.WELCOME);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setFinalPrompt('');
  };

  const currentAnswer = answers.find(a => a.questionId === QUESTIONS[currentQuestionIndex].id)?.value;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-slate-50" dir="rtl">
      
      {/* Header / Logo */}
      <header className="mb-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
           <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">🎓</div>
           <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">אני-פי-טי</h1>
        </div>
        <p className="text-indigo-600 font-semibold text-sm">למד טוב יותר עם GPT</p>
      </header>

      <main className="w-full max-w-2xl">
        
        {screen === AppScreen.WELCOME && (
          <div className="text-center animate-in fade-in slide-in-from-bottom-6 duration-700">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              בואו נתאים את <span className="text-indigo-600">GPT</span> <br/> בדיוק בשבילך
            </h2>
            <p className="text-xl text-slate-600 mb-10">שאלון קצר של 2 דקות שיהפוך את GPT לעוזר האישי המושלם שלך.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-bold text-slate-800 mb-1">דיוק מושלם</h3>
                <p className="text-sm text-slate-500">תשובות שקולעות למטרה</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-3xl mb-3">🎓</div>
                <h3 className="font-bold text-slate-800 mb-1">למד טוב יותר</h3>
                <p className="text-sm text-slate-500">בלי הסברים חוזרים</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-3xl mb-3">🛠️</div>
                <h3 className="font-bold text-slate-800 mb-1">מותאם אישית</h3>
                <p className="text-sm text-slate-500">בדיוק כמו שאתה אוהב</p>
              </div>
            </div>

            <button 
              onClick={handleStart}
              className="w-full py-5 px-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]"
            >
              בואו נתחיל
            </button>
          </div>
        )}

        {screen === AppScreen.INSTRUCTIONS && (
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-8">💡</div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">לפני שמתחילים...</h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              בהרבה מהשאלות ניתן לסמן כמה תשובות ואפשר להוסיף תשובות כדי שיתאים לך בדיוק :)
            </p>
            <button 
              onClick={handleProceedToQuiz}
              className="w-full py-4 px-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-lg font-bold shadow-md transition-all active:scale-[0.98]"
            >
              מעולה, הבנתי!
            </button>
          </div>
        )}

        {screen === AppScreen.QUESTIONNAIRE && (
          <div className="animate-in fade-in duration-300">
            <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />
            <QuestionCard 
              question={QUESTIONS[currentQuestionIndex]} 
              currentAnswer={currentAnswer}
              onAnswer={handleAnswerChange}
            />
            
            <div className="flex gap-4 mt-8">
              <button 
                onClick={handleNext}
                className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all"
              >
                {currentQuestionIndex === QUESTIONS.length - 1 ? 'סיום ויצירת פרומפט' : 'הבא'}
              </button>
              {currentQuestionIndex > 0 && (
                <button 
                  onClick={handleBack}
                  className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                >
                  חזרה
                </button>
              )}
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full mt-4 text-slate-400 hover:text-slate-600 transition-colors text-sm font-medium"
            >
              דלג על השאלה
            </button>
          </div>
        )}

        {screen === AppScreen.RESULT && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-slate-900 mb-2">🎉 הפרומפט שלך מוכן!</h2>
              <p className="text-slate-500">העתק אותו והדבק בהגדרות של ChatGPT</p>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 mb-6 shadow-2xl relative">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-300 animate-pulse">ה-AI שלנו משייף את הפרומפט שלך...</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-2 px-2">
                    <span className={`text-xs font-mono ${finalPrompt.length > 1500 ? 'text-red-400 font-bold' : 'text-slate-500'}`}>
                      {finalPrompt.length} / 1500 תווים
                    </span>
                    <span className="text-xs text-slate-600 bg-slate-800 px-2 py-0.5 rounded">Markdown</span>
                  </div>
                  <pre className="text-indigo-400 text-sm md:text-base font-mono whitespace-pre-wrap leading-relaxed h-64 overflow-y-auto ltr p-2 custom-scrollbar border border-slate-800 rounded-lg">
                    {finalPrompt}
                  </pre>
                  <button 
                    onClick={handleCopy}
                    className="w-full mt-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                      <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                    </svg>
                    {copyStatus}
                  </button>
                </>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span>סיימת בהצלחה! עכשיו צריך להעתיק את הפרומפט</span>
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">1</div>
                  <div>
                    <h4 className="font-bold text-slate-800">העתק את הפרומפט</h4>
                    <p className="text-sm text-slate-500">לחץ על הכפתור הכחול למעלה</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">2</div>
                  <div>
                    <h4 className="font-bold text-slate-800">פתח את ChatGPT</h4>
                    <p className="text-sm text-slate-500">לחץ על השם שלך בפינה התחתונה</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">3</div>
                  <div>
                    <h4 className="font-bold text-slate-800">בחר Custom Instructions</h4>
                    <p className="text-sm text-slate-500">הדבק את הטקסט בתיבה השנייה (How would you like ChatGPT to respond?)</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800">שמור וסיימת!</h4>
                    <p className="text-sm text-slate-500">מעכשיו כל שיחה תהיה מותאמת אליך</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center gap-3 text-amber-600 bg-amber-50 p-4 rounded-xl">
                <span className="text-2xl">⚠️</span>
                <p className="text-sm font-semibold italic">לא לשלוח את זה בהודעה רגילה! יש להדביק את זה בהגדרות האישיות.</p>
              </div>
            </div>

            <button 
              onClick={handleReset}
              className="w-full mt-8 py-4 text-slate-500 font-bold hover:text-indigo-600 transition-colors"
            >
              התחל שאלון חדש
            </button>
          </div>
        )}

      </main>

      <footer className="mt-12 text-slate-400 text-sm font-medium">
        נוצר באהבה עבור קהילת ה-AI בישראל 🇮🇱
      </footer>
    </div>
  );
};

export default App;
