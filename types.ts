
export enum QuestionType {
  SINGLE = 'single',
  MULTIPLE = 'multiple',
  TEXT = 'text'
}

export interface QuestionOption {
  value: string;
  label: string;
  emoji?: string;
}

export interface Question {
  id: string;
  title: string;
  subtitle?: string;
  type: QuestionType;
  options?: QuestionOption[];
  maxSelection?: number;
  hasOther?: boolean;
  otherPlaceholder?: string;
}

export interface AnswerValue {
  selected?: string | string[];
  other?: string;
  text?: string;
}

export interface Answer {
  questionId: string;
  value: AnswerValue;
}

export enum AppScreen {
  WELCOME = 'welcome',
  INSTRUCTIONS = 'instructions',
  QUESTIONNAIRE = 'questionnaire',
  RESULT = 'result'
}
