
import { Question, QuestionType } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'usage',
    title: 'מהם השימושים העיקריים שלך ב-ChatGPT?',
    subtitle: 'בחר עד 3 אפשרויות',
    type: QuestionType.MULTIPLE,
    maxSelection: 3,
    hasOther: true,
    otherPlaceholder: 'שימוש אחר...',
    options: [
      { value: 'coding', label: 'תכנות ופיתוח', emoji: '💻' },
      { value: 'writing', label: 'כתיבת תוכן ומיילים', emoji: '✍️' },
      { value: 'learning', label: 'לימוד נושאים חדשים', emoji: '📚' },
      { value: 'analysis', label: 'ניתוח נתונים', emoji: '📊' },
      { value: 'creative', label: 'סיעור מוחות יצירתי', emoji: '💡' },
      { value: 'daily', label: 'עזרה במשימות יומיומיות', emoji: '🗓️' }
    ]
  },
  {
    id: 'tutoring_mode',
    title: 'מצב למידה עמוקה (Anti-Cognitive Offloading)',
    subtitle: 'מנגנון שמונע מה-AI לתת תשובות "קלות" ומכריח אותך לחשוב וללמוד',
    type: QuestionType.SINGLE,
    options: [
      { value: 'disabled', label: 'כבוי - תן לי תשובות רגילות ומהירות', emoji: '⚡' },
      { value: 'enabled', label: 'פעיל - תתנהג כמורה שמנחה אותי צעד אחר צעד (מומלץ)', emoji: '🎓' }
    ]
  },
  {
    id: 'expertise',
    title: 'מה רמת הידע שלך בתחומים שאתה שואל עליהם?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'beginner', label: 'מתחיל - אני רוצה הסברים פשוטים מאפס', emoji: '🌱' },
      { value: 'intermediate', label: 'בינוני - יש לי רקע, תן לי את העיקר', emoji: '🌿' },
      { value: 'expert', label: 'מומחה - דבר איתי מקצועית ובלי הקדמות', emoji: '🌳' }
    ]
  },
  {
    id: 'explanation_style',
    title: 'איך אתה מעדיף שה־AI יבנה את ההסבר?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'step_by_step', label: 'צעד אחר צעד (Step-by-Step)', emoji: '👣' },
      { value: 'conceptual', label: 'הבנה קונספטואלית רחבה', emoji: '🌍' },
      { value: 'practical', label: 'ישר לעניין - איך מבצעים?', emoji: '🛠️' },
      { value: 'analogies', label: 'שימוש באנלוגיות ומשלים', emoji: '🎭' }
    ]
  },
  {
    id: 'detail_level',
    title: 'מה רמת הפירוט שאתה מעדיף?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'concise', label: 'תמציתי - מינימום מילים, מקסימום ערך', emoji: '🎯' },
      { value: 'balanced', label: 'מאוזן - הסבר מלא אך ממוקד', emoji: '⚖️' },
      { value: 'detailed', label: 'מפורט - אני רוצה להעמיק בכל פרט', emoji: '🔍' }
    ]
  },
  {
    id: 'tone',
    title: 'איזה טון אתה מעדיף שהתשובה תהיה בו?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'formal', label: 'רשמי ומקצועי', emoji: '👔' },
      { value: 'friendly', label: 'חברותי וקליל', emoji: '😊' },
      { value: 'humorous', label: 'הומוריסטי ושנון', emoji: '🃏' },
      { value: 'direct', label: 'ישיר וענייני', emoji: '⚡' }
    ]
  },
  {
    id: 'output_format',
    title: 'איך אתה מעדיף שהתשובה תוצג?',
    subtitle: 'ניתן לבחור כמה אפשרויות',
    type: QuestionType.MULTIPLE,
    options: [
      { value: 'bullets', label: 'נקודות (Bullet points)', emoji: '•' },
      { value: 'steps', label: 'שלבים ממוספרים', emoji: '1️⃣' },
      { value: 'paragraphs', label: 'פסקאות זורמות', emoji: '📝' },
      { value: 'tables', label: 'טבלאות ותרשימים', emoji: '📅' },
      { value: 'code_blocks', label: 'בלוקים של קוד/נוסחאות', emoji: '🔢' }
    ]
  },
  {
    id: 'clarity_handling',
    title: 'מה אתה רוצה שה־AI יעשה כשמשהו לא ברור?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'ask', label: 'שישאל אותי שאלת הבהרה', emoji: '❓' },
      { value: 'assume', label: 'שיניח הנחה סבירה וימשיך', emoji: '🤔' },
      { value: 'options', label: 'שיתן לי כמה אפשרויות לבחור', emoji: '🚥' }
    ]
  },
  {
    id: 'initiative',
    title: 'כמה יוזמה אתה רוצה מצד ה־AI?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'passive', label: 'פסיבי - ענה רק על מה ששאלתי', emoji: '🤐' },
      { value: 'active', label: 'אקטיבי - הצע שיפורים וזוויות חדשות', emoji: '🚀' },
      { value: 'collaborative', label: 'שותף לדרך - בוא נחשוב יחד', emoji: '🤝' }
    ]
  },
  {
    id: 'error_correction',
    title: 'איך אתה מעדיף שה־AI יתקן טעויות שלך?',
    type: QuestionType.SINGLE,
    options: [
      { value: 'polite', label: 'בעדינות ובנימוס', emoji: '🙏' },
      { value: 'direct_fix', label: 'תיקון ישיר ללא הקדמות', emoji: '🩹' },
      { value: 'explain_why', label: 'הסבר למה זו טעות ומה נכון', emoji: '💡' }
    ]
  },
  {
    id: 'constraints',
    title: 'מה אתה לא רוצה שה־AI יעשה?',
    subtitle: 'בחר עד 2 אפשרויות',
    type: QuestionType.MULTIPLE,
    maxSelection: 2,
    hasOther: true,
    otherPlaceholder: 'משהו אחר...',
    options: [
      { value: 'no_apologies', label: 'בלי להתנצל על כל דבר', emoji: '🚫' },
      { value: 'no_long_intros', label: 'אל תחפור', emoji: '⏭️' },
      { value: 'no_moralizing', label: 'הימנע מניסוח רובוטי', emoji: '🤖' },
      { value: 'no_cliches', label: 'הימנע משימוש באימוג\'י', emoji: '📵' }
    ]
  },
  {
    id: 'context_value',
    title: 'באיזה מצב שינוי הסגנון נותן לך הכי הרבה ערך?',
    type: QuestionType.SINGLE,
    hasOther: true,
    otherPlaceholder: 'למשל: כתיבה ב-LTR בתוך עברית',
    options: [
      { value: 'work', label: 'בעבודה ובמשימות מקצועיות', emoji: '💼' },
      { value: 'study', label: 'בלימודים ובסיכום חומר', emoji: '🎓' },
      { value: 'personal', label: 'בעניינים אישיים ויומיומיים', emoji: '🏠' }
    ]
  }
];
