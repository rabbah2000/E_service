import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Loader2, History, Download, Share2, Star, Eye, Trash2, Filter } from 'lucide-react';
import { analyzeImage } from '../lib/gemini';
import Visualization from '../components/Visualization3D';
import YouTubeRecommendations from '../components/YouTubeRecommendations';

interface AnalysisHistory {
  id: string;
  imageUrl: string;
  analysis: string;
  date: string;
  isFavorite: boolean;
  analysisType: string;
}

type AnalysisType = {
  id: string;
  name: string;
  description: string;
  prompt: string;
};

const analysisTypes: AnalysisType[] = [
  {
    id: 'garden',
    name: 'حديقة',
    description: 'تحليل وتوصيات للحدائق والمساحات الخضراء',
    prompt: `Analyze this garden or outdoor space and provide a detailed analysis in Arabic. 
    Please provide a comprehensive assessment including:

    1. الوضع الحالي (Current State):
    - وصف المساحة الحالية
    - حالة النباتات والأشجار
    - المشاكل الظاهرة
    - العناصر الموجودة

    2. توصيات التحسين (Improvement Recommendations):
    - اقتراحات محددة للتحسين
    - أنواع النباتات المناسبة
    - العناصر الجمالية المقترحة
    - تحسينات البنية التحتية

    3. النتائج المتوقعة (Expected Results):
    - كيف ستبدو المساحة بعد التحسينات
    - الفوائد البيئية
    - القيمة الجمالية
    - الفوائد العملية

    4. خطة التنفيذ (Implementation Plan):
    - المراحل المقترحة للتنفيذ
    - المدة الزمنية المتوقعة
    - الأولويات المقترحة
    - النصائح للصيانة المستقبلية`
  },
  {
    id: 'interior',
    name: 'ديكور داخلي',
    description: 'تحليل وتوصيات للديكور الداخلي والتصميم',
    prompt: `Analyze this interior space and provide a detailed analysis in Arabic. 
    Please provide a comprehensive assessment including:

    1. الوضع الحالي (Current State):
    - وصف المساحة الحالية
    - الألوان والأنماط المستخدمة
    - المشاكل الظاهرة
    - العناصر الموجودة

    2. توصيات التحسين (Improvement Recommendations):
    - اقتراحات محددة للتحسين
    - الألوان والأنماط المناسبة
    - العناصر الجمالية المقترحة
    - تحسينات التصميم

    3. النتائج المتوقعة (Expected Results):
    - كيف ستبدو المساحة بعد التحسينات
    - الفوائد الوظيفية
    - القيمة الجمالية
    - تحسين جودة الحياة

    4. خطة التنفيذ (Implementation Plan):
    - المراحل المقترحة للتنفيذ
    - المدة الزمنية المتوقعة
    - الأولويات المقترحة
    - نصائح الصيانة`
  },
  {
    id: 'building',
    name: 'مبنى',
    description: 'تحليل وتوصيات للمباني والهياكل',
    prompt: `Analyze this building or structure and provide a detailed analysis in Arabic. 
    Please provide a comprehensive assessment including:

    1. الوضع الحالي (Current State):
    - وصف المبنى الحالي
    - حالة الهيكل والمواد
    - المشاكل الظاهرة
    - العناصر الموجودة

    2. توصيات التحسين (Improvement Recommendations):
    - اقتراحات محددة للتحسين
    - المواد والتقنيات المناسبة
    - العناصر الهيكلية المقترحة
    - تحسينات السلامة

    3. النتائج المتوقعة (Expected Results):
    - كيف سيبدو المبنى بعد التحسينات
    - الفوائد الهيكلية
    - القيمة الجمالية
    - تحسين السلامة

    4. خطة التنفيذ (Implementation Plan):
    - المراحل المقترحة للتنفيذ
    - المدة الزمنية المتوقعة
    - الأولويات المقترحة
    - نصائح الصيانة`
  },
  {
    id: 'furniture',
    name: 'أثاث',
    description: 'تحليل وتوصيات للأثاث والمفروشات',
    prompt: `Analyze this furniture or furnishing and provide a detailed analysis in Arabic. 
    Please provide a comprehensive assessment including:

    1. الوضع الحالي (Current State):
    - وصف القطعة الحالية
    - حالة المواد والهيكل
    - المشاكل الظاهرة
    - العناصر الموجودة

    2. توصيات التحسين (Improvement Recommendations):
    - اقتراحات محددة للتحسين
    - المواد والتصميم المناسب
    - العناصر الجمالية المقترحة
    - تحسينات الوظيفة

    3. النتائج المتوقعة (Expected Results):
    - كيف ستكون القطعة بعد التحسينات
    - الفوائد الوظيفية
    - القيمة الجمالية
    - تحسين الراحة

    4. خطة التنفيذ (Implementation Plan):
    - المراحل المقترحة للتنفيذ
    - المدة الزمنية المتوقعة
    - الأولويات المقترحة
    - نصائح الصيانة`
  }
];

const ImageAnalysisPage = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedAnalysisType, setSelectedAnalysisType] = useState<string>('garden');
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (newAnalysis: string) => {
    const newHistoryItem: AnalysisHistory = {
      id: Date.now().toString(),
      imageUrl: previewUrl,
      analysis: newAnalysis,
      date: new Date().toLocaleDateString('ar-SA'),
      isFavorite: false,
      analysisType: selectedAnalysisType
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('analysisHistory', JSON.stringify(updatedHistory));
  };

  const toggleFavorite = (id: string) => {
    const updatedHistory = history.map(item =>
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    setHistory(updatedHistory);
    localStorage.setItem('analysisHistory', JSON.stringify(updatedHistory));
  };

  const deleteAnalysis = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('analysisHistory', JSON.stringify(updatedHistory));
  };

  const downloadAnalysis = (analysis: string) => {
    const element = document.createElement('a');
    const file = new Blob([analysis], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `analysis-${new Date().toISOString()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const shareAnalysis = async (analysis: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'تحليل الصورة',
          text: analysis,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(analysis);
      alert('تم نسخ التحليل إلى الحافظة');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('حجم الصورة كبير جداً. الحد الأقصى هو 5 ميجابايت');
        return;
      }

      if (!file.type.startsWith('image/')) {
        setError('يرجى اختيار ملف صورة صالح');
        return;
      }

      setSelectedImage(file);
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImageWithGemini = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError('');
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64Image = reader.result as string;
          const selectedType = analysisTypes.find(type => type.id === selectedAnalysisType);
          const result = await analyzeImage(base64Image, selectedType?.prompt || '');
          setAnalysis(result);
          saveToHistory(result);
        } catch (error: any) {
          console.error('Error analyzing image:', error);
          setError(error.message || 'حدث خطأ أثناء تحليل الصورة. يرجى المحاولة مرة أخرى.');
        } finally {
          setLoading(false);
        }
      };
      reader.onerror = () => {
        setError('حدث خطأ أثناء قراءة الصورة');
        setLoading(false);
      };
      reader.readAsDataURL(selectedImage);
    } catch (error: any) {
      console.error('Error reading image:', error);
      setError(error.message || 'حدث خطأ أثناء قراءة الصورة. يرجى المحاولة مرة أخرى.');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">تحليل الصور وتقديم التوصيات</h1>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="btn btn-secondary"
        >
          <History className="w-5 h-5 mr-2" />
          {showHistory ? 'إخفاء السجل' : 'عرض السجل'}
        </button>
      </div>

      {showHistory && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">سجل التحليلات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-sm text-gray-500">{item.date}</span>
                    <span className="ml-2 text-sm font-medium text-primary">
                      {analysisTypes.find(type => type.id === item.analysisType)?.name}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className={`p-1 rounded-full ${
                        item.isFavorite ? 'text-yellow-500' : 'text-gray-400'
                      }`}
                    >
                      <Star className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => deleteAnalysis(item.id)}
                      className="p-1 text-red-500 rounded-full hover:bg-red-50"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <img
                  src={item.imageUrl}
                  alt="Analysis preview"
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <div className="flex justify-between">
                  <button
                    onClick={() => downloadAnalysis(item.analysis)}
                    className="btn btn-sm btn-secondary"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    تحميل
                  </button>
                  <button
                    onClick={() => shareAnalysis(item.analysis)}
                    className="btn btn-sm btn-primary"
                  >
                    <Share2 className="w-4 h-4 mr-1" />
                    مشاركة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع التحليل
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {analysisTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedAnalysisType(type.id)}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    selectedAnalysisType === type.id
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  <h3 className="font-medium mb-1">{type.name}</h3>
                  <p className="text-sm text-gray-500">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            {!previewUrl ? (
              <div className="space-y-4">
                <Upload className="w-12 h-12 mx-auto text-gray-400" />
                <p className="text-gray-600">اسحب وأفلت الصورة هنا أو انقر للاختيار</p>
                <p className="text-sm text-gray-500 mb-4">
                  يدعم الملفات من نوع: JPG, PNG (الحد الأقصى: 5MB)
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="btn btn-primary cursor-pointer"
                >
                  اختيار صورة
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-h-64 mx-auto rounded-lg"
                />
                <button
                  onClick={() => {
                    setSelectedImage(null);
                    setPreviewUrl('');
                    setAnalysis('');
                    setError('');
                  }}
                  className="btn btn-secondary"
                >
                  تغيير الصورة
                </button>
              </div>
            )}
          </div>
        </div>

        {selectedImage && (
          <button
            onClick={analyzeImageWithGemini}
            disabled={loading}
            className="btn btn-primary w-full mb-8"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                جاري التحليل...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5 mr-2" />
                تحليل الصورة
              </>
            )}
          </button>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-8">
            {error}
          </div>
        )}

        {analysis && (
          <div className="bg-white rounded-lg shadow-lg p-6 mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">نتائج التحليل</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShow3D(!show3D)}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Eye className="w-5 h-5" />
                  <span>{show3D ? 'Masquer la visualisation' : 'Afficher la visualisation'}</span>
                </button>
                <button
                  onClick={() => downloadAnalysis(analysis)}
                  className="btn btn-sm btn-secondary"
                >
                  <Download className="w-4 h-4 mr-1" />
                  تحميل
                </button>
                <button
                  onClick={() => shareAnalysis(analysis)}
                  className="btn btn-sm btn-primary"
                >
                  <Share2 className="w-4 h-4 mr-1" />
                  مشاركة
                </button>
              </div>
            </div>

            {show3D && (
              <div className="mt-6">
                <Visualization type={selectedAnalysisType} analysis={analysis} />
              </div>
            )}

            {analysis && (
              <div className="mt-6">
                <YouTubeRecommendations analysis={analysis} type={selectedAnalysisType} />
              </div>
            )}

            <div className="prose max-w-none">
              {analysis.split('\n').map((line, index) => (
                <p key={index} className="mb-2">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageAnalysisPage;