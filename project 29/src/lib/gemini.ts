import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const analyzeImage = async (imageData: string, customPrompt?: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Nettoyer les données de l'image
    const base64Image = imageData.split(',')[1];

    const prompt = customPrompt || `
أنت خبير في السباكة. انظر إلى هذه الصورة وحلل المشكلة الظاهرة تحديداً. ركز فقط على المشكلة المحددة المعروضة في الصورة، ولا تذكر معلومات عامة.

1. المشكلة المحددة (Specific Problem):
- نوع المشكلة بدقة (مثل: تسرب، انسداد، تلف)
- وصف مختصر للمشكلة
- موقعها التقريبي في الصورة

2. الحلول المقترحة (Suggested Solutions):
- خطوات إصلاح محددة خطوة بخطوة
- الأدوات المطلوبة
- مستوى الصعوبة (سهل، متوسط، صعب)

IMPORTANT: 
في نهاية التحليل، أضف القسم التالي على سطر جديد تمامًا:
"SEARCH_KEYWORDS: " 
ثم في نفس السطر مباشرة، أدرج 3 إلى 5 كلمات مفتاحية باللغة العربية، مفصولة بفواصل، بدون سطر جديد أو نقاط. هذه الكلمات يجب أن تكون دقيقة جدًا لكي تساعد المستخدم في البحث على YouTube لحل المشكلة المعينة.

مثال على الشكل المطلوب:
SEARCH_KEYWORDS: تسرب مياه تحت الحوض، كيفية تغيير وصلة صرف، إصلاح ماسورة مكسورة
`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image
        }
      }
    ]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error;
  }
};

export const extractSearchKeywords = (analysis: string): string[] => {
  try {
    const keywordsMatch = analysis.match(/SEARCH_KEYWORDS:\s*([^\n]+)/i);
    if (keywordsMatch && keywordsMatch[1]) {
      return keywordsMatch[1]
        .split(',')
        .map(keyword => keyword.trim())
        .filter(keyword => keyword.length > 0);
    }
    return [];
  } catch (error) {
    console.error('Error extracting keywords:', error);
    return [];
  }
};
