export const translations = {
  tr: {
    // Home Page
    title: "AI Prompt Mühendisi",
    subtitle: "Hedefleriniz için güçlü, optimize edilmiş promptlar oluşturun",
    inputPlaceholder: "Promptunuzu buraya yazın...",
    pressEnter: "Enter'a basın veya butona tıklayın",
    generateButton: "Prompt Oluştur",
    
    // Mode Selection
    quickMode: "Sana Güveniyorum",
    quickModeDesc: "AI otomatik olarak en iyi promptları oluşturacak",
    detailedMode: "Ayrıntıları Belirle",
    detailedModeDesc: "3-5 soru ile promptu özelleştir",
    
    // Questions
    questionProgress: "Soru {{current}}/{{total}}",
    nextQuestion: "Sonraki Soru",
    generatePrompts: "Promptları Oluştur",
    
    // Loading
    aiThinking: "AI düşünüyor...",
    generatingDraft: "Taslak oluşturuluyor...",
    optimizing: "Optimize ediliyor...",
    creatingVariations: "Varyasyonlar oluşturuluyor...",
    
    // Results
    option: "Seçenek",
    selectPrompt: "Bu Promptu Seç",
    copyPrompt: "Kopyala",
    copied: "Kopyalandı!",
    regenerate: "Tekrar Oluştur",
    newPrompt: "Yeni Prompt",
    
    // Settings
    settings: "Ayarlar",
    aiConfiguration: "AI Konfigürasyonu",
    ai1Label: "AI-1 (Taslak Üretici)",
    ai2Label: "AI-2 (Optimizasyon)",
    selectModel: "Model Seçin",
    apiKey: "API Anahtarı",
    apiKeyPlaceholder: "API anahtarınızı girin",
    language: "Dil",
    turkish: "Türkçe",
    english: "English",
    saveSettings: "Ayarları Kaydet",
    settingsSaved: "Ayarlar kaydedildi!",
    
    // Errors
    error: "Hata",
    settingsRequired: "Lütfen önce ayarlardan AI modellerini ve API anahtarlarını yapılandırın",
    goToSettings: "Ayarlara Git",
    apiError: "API hatası oluştu. Lütfen API anahtarlarınızı kontrol edin.",
    
    // AI Providers
    providers: {
      "openai-gpt4": "OpenAI GPT-4",
      "openai-gpt35": "OpenAI GPT-3.5 Turbo",
      "claude-sonnet": "Claude 3.5 Sonnet",
      "claude-opus": "Claude 3 Opus",
      "gemini-pro": "Google Gemini 1.5 Pro",
      "gemini-flash": "Google Gemini Flash",
      "perplexity": "Perplexity",
      "xai-grok": "xAI Grok",
    },
  },
  en: {
    // Home Page
    title: "AI Prompt Engineer",
    subtitle: "Create powerful, optimized prompts for your goals",
    inputPlaceholder: "Write your prompt here...",
    pressEnter: "Press Enter or click the button",
    generateButton: "Generate Prompt",
    
    // Mode Selection
    quickMode: "I Trust You",
    quickModeDesc: "AI will automatically create the best prompts",
    detailedMode: "Specify Details",
    detailedModeDesc: "Customize prompt with 3-5 questions",
    
    // Questions
    questionProgress: "Question {{current}}/{{total}}",
    nextQuestion: "Next Question",
    generatePrompts: "Generate Prompts",
    
    // Loading
    aiThinking: "AI is thinking...",
    generatingDraft: "Generating draft...",
    optimizing: "Optimizing...",
    creatingVariations: "Creating variations...",
    
    // Results
    option: "Option",
    selectPrompt: "Select This Prompt",
    copyPrompt: "Copy",
    copied: "Copied!",
    regenerate: "Regenerate",
    newPrompt: "New Prompt",
    
    // Settings
    settings: "Settings",
    aiConfiguration: "AI Configuration",
    ai1Label: "AI-1 (Draft Generator)",
    ai2Label: "AI-2 (Optimization)",
    selectModel: "Select Model",
    apiKey: "API Key",
    apiKeyPlaceholder: "Enter your API key",
    language: "Language",
    turkish: "Türkçe",
    english: "English",
    saveSettings: "Save Settings",
    settingsSaved: "Settings saved!",
    
    // Errors
    error: "Error",
    settingsRequired: "Please configure AI models and API keys in settings first",
    goToSettings: "Go to Settings",
    apiError: "API error occurred. Please check your API keys.",
    
    // AI Providers
    providers: {
      "openai-gpt4": "OpenAI GPT-4",
      "openai-gpt35": "OpenAI GPT-3.5 Turbo",
      "claude-sonnet": "Claude 3.5 Sonnet",
      "claude-opus": "Claude 3 Opus",
      "gemini-pro": "Google Gemini 1.5 Pro",
      "gemini-flash": "Google Gemini Flash",
      "perplexity": "Perplexity",
      "xai-grok": "xAI Grok",
    },
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.tr;

export function getBrowserLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('tr')) return 'tr';
  return 'en';
}

export function interpolate(text: string, params: Record<string, string | number>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) => String(params[key] || ''));
}
