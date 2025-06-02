import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export const analyzeImage = async (imageData: string, customPrompt?: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Nettoyer les données de l'image
    const base64Image = imageData.split(',')[1];
    
    const prompt = customPrompt || `You are a plumbing expert. Look at this image and identify EXACTLY what plumbing issue is shown. Provide a brief analysis in Arabic focusing only on the specific plumbing problem.

    1. المشكلة المحددة (Specific Problem):
    - تحديد نوع المشكلة بالضبط (مثل: تسرب، انسداد، تلف)
    - وصف مختصر للمشكلة
    - موقع المشكلة في الصورة

    2. الحلول المقترحة (Suggested Solutions):
    - خطوات إصلاح محددة
    - الأدوات المطلوبة
    - مستوى الصعوبة

    IMPORTANT: At the end of your analysis, add a section called "SEARCH_KEYWORDS:" followed by 3-5 specific plumbing-related YouTube search keywords that will help find tutorials for fixing this EXACT problem.
    Make sure the keywords are in arabic and VERY specific to the exact plumbing problem shown in the image.`;

    const result = await model.generateContent([prompt, {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image
      }
    }]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error;
  }
};

export const extractSearchKeywords = (analysis: string): string[] => {
  try {
    // Chercher la section des mots-clés
    const keywordsMatch = analysis.match(/SEARCH_KEYWORDS:\s*([^\n]+)/i);
    if (keywordsMatch && keywordsMatch[1]) {
      // Extraire et nettoyer les mots-clés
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