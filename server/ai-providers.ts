import type { AIProvider } from "@shared/schema";

interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface AIResponse {
  content: string;
  error?: string;
}

// OpenAI Integration
async function callOpenAI(
  apiKey: string,
  model: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return { content: "", error: error.error?.message || "OpenAI API error" };
    }

    const data = await response.json();
    return { content: data.choices[0].message.content };
  } catch (error) {
    return { content: "", error: String(error) };
  }
}

// Anthropic Claude Integration
async function callClaude(
  apiKey: string,
  model: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  try {
    const systemMessage = messages.find(m => m.role === "system")?.content || "";
    const userMessages = messages.filter(m => m.role !== "system");

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: model,
        system: systemMessage,
        messages: userMessages,
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return { content: "", error: error.error?.message || "Claude API error" };
    }

    const data = await response.json();
    return { content: data.content[0].text };
  } catch (error) {
    return { content: "", error: String(error) };
  }
}

// Google Gemini Integration
async function callGemini(
  apiKey: string,
  model: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  try {
    const prompt = messages.map(m => `${m.role}: ${m.content}`).join("\n\n");

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2000,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      return { content: "", error: error.error?.message || "Gemini API error" };
    }

    const data = await response.json();
    return { content: data.candidates[0].content.parts[0].text };
  } catch (error) {
    return { content: "", error: String(error) };
  }
}

// Perplexity Integration
async function callPerplexity(
  apiKey: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  try {
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-sonar-small-128k-online",
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return { content: "", error: error.error?.message || "Perplexity API error" };
    }

    const data = await response.json();
    return { content: data.choices[0].message.content };
  } catch (error) {
    return { content: "", error: String(error) };
  }
}

// xAI Grok Integration
async function callXAI(
  apiKey: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  try {
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-beta",
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return { content: "", error: error.error?.message || "xAI API error" };
    }

    const data = await response.json();
    return { content: data.choices[0].message.content };
  } catch (error) {
    return { content: "", error: String(error) };
  }
}

// Main function to call appropriate AI provider
export async function callAI(
  provider: AIProvider,
  apiKey: string,
  messages: AIMessage[]
): Promise<AIResponse> {
  switch (provider) {
    case "openai-gpt4":
      return callOpenAI(apiKey, "gpt-4", messages);
    case "openai-gpt35":
      return callOpenAI(apiKey, "gpt-3.5-turbo", messages);
    case "claude-sonnet":
      return callClaude(apiKey, "claude-3-5-sonnet-20241022", messages);
    case "claude-opus":
      return callClaude(apiKey, "claude-3-opus-20240229", messages);
    case "gemini-pro":
      return callGemini(apiKey, "gemini-1.5-pro", messages);
    case "gemini-flash":
      return callGemini(apiKey, "gemini-1.5-flash", messages);
    case "perplexity":
      return callPerplexity(apiKey, messages);
    case "xai-grok":
      return callXAI(apiKey, messages);
    default:
      return { content: "", error: "Unsupported AI provider" };
  }
}
