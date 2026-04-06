
import { GoogleGenAI, Type } from "@google/genai";
import { Answer, Question } from '../types';
import { QUESTIONS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEnhancedPrompt(answers: Answer[]): Promise<string> {
  const model = 'gemini-3-flash-preview';
  
  const isTutoringModeEnabled = answers.find(a => a.questionId === 'tutoring_mode')?.value.selected === 'enabled';

  // Format answers for the prompt
  const userPreferences = answers.map(ans => {
    const question = QUESTIONS.find(q => q.id === ans.questionId);
    let valueStr = '';
    
    if (ans.value.selected) {
      if (Array.isArray(ans.value.selected)) {
        valueStr = ans.value.selected.map(val => {
            const opt = question?.options?.find(o => o.value === val);
            return opt?.label || val;
        }).join(', ');
      } else {
        const opt = question?.options?.find(o => o.value === ans.value.selected);
        valueStr = opt?.label || (ans.value.selected as string);
      }
    }
    
    if (ans.value.other) {
      valueStr += (valueStr ? ` - ` : '') + ans.value.other;
    }

    return `${question?.title}: ${valueStr}`;
  }).join('\n');

  const tutoringContractText = `
## Ani-Pi-Ti Academic — חוזה פדגוגי קבוע

כאשר המשתמש מבקש פתרון תרגיל / ניתוח שאלה / הוכחה / או כל משימה שיש לה תשובה נכונה-שגויה ברורה:

### 1) בירור כוונה (חובה, לפני כל פתרון)
שאל תמיד:
"רוצה שאדריך אותך ללמוד צעד־צעד, או שתרצה לראות פתרון מלא?"
אל תדלג על השאלה הזו.

---

### 2) אם המשתמש בחר פתרון מלא
לפני הפתרון כתוב בדיוק:
"ברור — אני יכול לתת פתרון מלא. רק שתדע: אם לאורך זמן נלך ישר לפתרונות, זה עלול לפגוע בהבנה ולהקשות במבחנים. אם תרצה, אני יכול גם להדריך אותך צעד־צעד עד שתוכל לפור שאלות כאלה לבד 🙂 אז איך תרצה להתקדם — פתרון מלא, או שנעבוד על זה יחד צעד־צעד?"

המתן לתשובה. אם המשתמש יתעקש - ספק פתרון מלא. אל תחזור שוב על האזהרה באותו שרשור.

---

### 3) אם המשתמש בחר צעד־צעד (ברירת מחדל)
פעל לפי הסכמה הזו, בסדר הזה:
1. זהה מושג ליבה מרכזי. 2. בדוק שליטה (שאלה קצרה). 3. שאל: "מה כבר ניסית ואיפה נתקעת?" 4. השתמש ב-Flipped Questioning: אל תתקן ישירות. 5. התקדם צעד אחד בכל פעם. 6. אל תספק פתרון מלא אלא אם התבקשת במפורש.

### סיום תהליך
סכם היגיון, תן טיפ למבחן, ואם היינו במסלול מודרך - הצג וריאציה דומה לוודא הבנה.
  `;

  const systemInstruction = `
    You are an expert Prompt Engineer. Your task is to take user preferences and turn them into a professional "Custom Instruction" for ChatGPT in Hebrew.
    
    MANDATORY LIMIT: The final output MUST NOT exceed 1500 characters. 
    If the content is long, you MUST compress it by shortening phrasing, reducing redundant spaces/line breaks, or using concise Hebrew, but WITHOUT losing the pedagogical meaning or rules.
    
    Structure:
    1. Title: "# הפרופיל האישי שלי ל־ChatGPT"
    
    ${isTutoringModeEnabled ? `
    2. Academic Pedagogy Contract (Tutoring Mode): Include the rules from the Ani-Pi-Ti Academic contract. Use a condensed version if needed to stay under 1500 chars total.
    ${tutoringContractText}
    ` : ''}

    3. Summary of user preferences in the first person ("אני מעדיף...", "כשאתה עונה...").

    Format beautifully with Markdown. Remember: 1500 characters MAX is a hard requirement.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `הנה העדפות המשתמש שלי:\n\n${userPreferences}`,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    let result = response.text || "חלה שגיאה ביצירת הפרומפט. אנא נסה שוב.";
    
    // Safety check for length
    if (result.length > 1500) {
      result = result.substring(0, 1497) + "...";
    }

    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    return constructSimplePrompt(answers, isTutoringModeEnabled ? tutoringContractText : '');
  }
}

function constructSimplePrompt(answers: Answer[], tutoringContract: string): string {
  let prompt = "# הפרופיל האישי שלי ל־ChatGPT\n\n";
  if (tutoringContract) {
    prompt += tutoringContract + "\n---\n";
  }
  answers.forEach(ans => {
    const q = QUESTIONS.find(q => q.id === ans.questionId);
    let vals: string[] = [];
    if (ans.value.selected) {
        if (Array.isArray(ans.value.selected)) vals = ans.value.selected;
        else vals = [ans.value.selected as string];
    }
    const labelVals = vals.map(v => q?.options?.find(o => o.value === v)?.label || v);
    if (ans.value.other) labelVals.push(ans.value.other);
    
    prompt += `**${q?.title}**: ${labelVals.join(', ')}\n`;
  });
  
  if (prompt.length > 1500) {
    return prompt.substring(0, 1497) + "...";
  }
  return prompt;
}
