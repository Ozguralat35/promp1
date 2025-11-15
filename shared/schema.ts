import { z } from "zod";

// AI Provider Types
export const aiProviders = [
  "openai-gpt4",
  "openai-gpt35",
  "claude-sonnet",
  "claude-opus",
  "gemini-pro",
  "gemini-flash",
  "perplexity",
  "xai-grok",
] as const;

export type AIProvider = typeof aiProviders[number];

export const aiProviderSchema = z.enum(aiProviders);

// AI Provider Display Names
export const aiProviderNames: Record<AIProvider, string> = {
  "openai-gpt4": "OpenAI GPT-4",
  "openai-gpt35": "OpenAI GPT-3.5 Turbo",
  "claude-sonnet": "Claude 3.5 Sonnet",
  "claude-opus": "Claude 3 Opus",
  "gemini-pro": "Google Gemini 1.5 Pro",
  "gemini-flash": "Google Gemini Flash",
  "perplexity": "Perplexity",
  "xai-grok": "xAI Grok",
};

// Settings Schema
export const settingsSchema = z.object({
  ai1Provider: aiProviderSchema,
  ai1ApiKey: z.string().min(1, "API anahtarı gerekli"),
  ai2Provider: aiProviderSchema,
  ai2ApiKey: z.string().min(1, "API anahtarı gerekli"),
  language: z.enum(["tr", "en"]),
});

export type Settings = z.infer<typeof settingsSchema>;

// Question Schema for detailed mode
export const questionSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
});

export type Question = z.infer<typeof questionSchema>;

// Prompt Generation Request
export const generatePromptRequestSchema = z.object({
  userPrompt: z.string().min(1),
  mode: z.enum(["quick", "detailed"]),
  questions: z.array(questionSchema).optional(),
  ai1Provider: aiProviderSchema,
  ai1ApiKey: z.string(),
  ai2Provider: aiProviderSchema,
  ai2ApiKey: z.string(),
});

export type GeneratePromptRequest = z.infer<typeof generatePromptRequestSchema>;

// Generated Prompt Result
export const promptResultSchema = z.object({
  option1: z.string(),
  option2: z.string(),
  metadata: z.object({
    ai1Provider: z.string(),
    ai2Provider: z.string(),
    processingTime: z.number(),
    mode: z.enum(["quick", "detailed"]),
  }),
});

export type PromptResult = z.infer<typeof promptResultSchema>;

// Questions Generation Request
export const generateQuestionsRequestSchema = z.object({
  userPrompt: z.string().min(1),
  ai1Provider: aiProviderSchema,
  ai1ApiKey: z.string(),
});

export type GenerateQuestionsRequest = z.infer<typeof generateQuestionsRequestSchema>;

// Questions Response
export const questionsResponseSchema = z.object({
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
  })),
});

export type QuestionsResponse = z.infer<typeof questionsResponseSchema>;
