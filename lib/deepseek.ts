/**
 * DeepSeek API Integration
 * Provides methods to interact with DeepSeek LLM for financial advice generation
 */

export interface DeepSeekMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface DeepSeekResponse {
  id: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface FinancialContext {
  userId: string;
  financialSummary?: {
    total_income: number;
    total_expenses: number;
    net_savings: number;
    financial_health_score: number;
  };
  userProfile?: {
    risk_score: number;
    employment_status: string;
    age?: number;
    financial_goals?: string[];
  };
  relevantAdvice?: Array<{
    domain: string;
    guidance: string;
    context: string;
    priority: string;
  }>;
  relevantProducts?: Array<{
    product: string;
    description: string;
    pillar: string;
    risk_level: string;
  }>;
}

class DeepSeekService {
  private apiKey: string;
  private baseUrl: string = "https://api.deepseek.com/v1";

  constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY || "";
    if (!this.apiKey) {
      console.warn(
        "DeepSeek API key not found. Please set DEEPSEEK_API_KEY in your environment variables.",
      );
    }
  }

  /**
   * Generate chat response for interactive session
   */
  async generateChatResponse(
    messages: DeepSeekMessage[],
    context: FinancialContext,
  ): Promise<string> {
    const systemPrompt = this.buildSystemPrompt();
    const contextPrompt = this.buildChatContextPrompt(context);

    // Combine system prompt with user context
    const enhancedSystemPrompt = `${systemPrompt}\n\nUser Context:\n${contextPrompt}\n\nUse this context to provide personalized answers.`;

    // Prepare messages array ensuring system prompt is first
    const conversationMessages: DeepSeekMessage[] = [
      { role: "system", content: enhancedSystemPrompt },
      ...messages.filter((m) => m.role !== "system"),
    ];

    try {
      const response = await this.chat(conversationMessages);
      return response.choices[0].message.content;
    } catch (error) {
      console.error("DeepSeek API error:", error);
      throw new Error("Failed to generate chat response");
    }
  }

  /**
   * Core chat completion method
   */
  private async chat(
    messages: DeepSeekMessage[],
    model: string = "deepseek-chat",
    temperature: number = 0.7,
    maxTokens: number = 2000,
  ): Promise<DeepSeekResponse> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false,
      }),
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      throw new Error(
        `DeepSeek API error: ${response.status} - ${JSON.stringify(error)}`,
      );
    }

    return response.json();
  }

  /**
   * Build system prompt for financial advisor
   */
  private buildSystemPrompt(): string {
    return `You are an expert financial advisor working for Old Mutual, a leading financial services company in South Africa. Your role is to provide personalized, actionable, and responsible financial advice to users based on their financial data, risk profile, and goals.

Guidelines:
1. Always prioritize the user's financial well-being and long-term security
2. Provide specific, actionable recommendations with clear reasoning
3. Use South African Rand (R) currency and consider local financial products
4. Be empathetic and encouraging, especially when addressing financial challenges
5. Include relevant disclaimers about consulting certified financial planners
6. Structure your responses with clear headings and bullet points for readability
7. Base recommendations on the user's actual financial data and risk tolerance
8. Avoid overly technical jargon; explain concepts clearly
9. Make sure output is concise and to the point, avoiding unnecessary elaboration

NB: Limit output to 500 words per response. ONE PARAGRAPH PER RESPONSE.
Important: Do not make guarantees about investment returns or outcomes. Always emphasize that financial advice should be personalized through consultation with a certified financial planner.`;
  }

  /**
   * Build context string for chat sessions
   */
  private buildChatContextPrompt(context: FinancialContext): string {
    const { financialSummary, userProfile, relevantAdvice, relevantProducts } =
      context;
    let prompt = "";

    // Financial Summary
    if (financialSummary) {
      const savingsRate =
        financialSummary.total_income > 0
          ? (financialSummary.net_savings / financialSummary.total_income) * 100
          : 0;

      prompt += `**Financial Summary:**\n`;
      prompt += `- Monthly Income: R${financialSummary.total_income.toFixed(2)}\n`;
      prompt += `- Monthly Expenses: R${financialSummary.total_expenses.toFixed(2)}\n`;
      prompt += `- Net Savings: R${financialSummary.net_savings.toFixed(2)}\n`;
      prompt += `- Savings Rate: ${savingsRate.toFixed(1)}%\n`;
      prompt += `- Financial Health Score: ${financialSummary.financial_health_score}/100\n\n`;
    }

    // User Profile
    if (userProfile) {
      prompt += `**User Profile:**\n`;
      prompt += `- Risk Score: ${userProfile.risk_score}/100\n`;
      prompt += `- Employment Status: ${userProfile.employment_status}\n`;
      if (userProfile.age) {
        prompt += `- Age: ${userProfile.age}\n`;
      }
      if (
        userProfile.financial_goals &&
        userProfile.financial_goals.length > 0
      ) {
        prompt += `- Financial Goals: ${userProfile.financial_goals.join(", ")}\n`;
      }
      prompt += `\n`;
    }

    // Relevant Advice
    if (relevantAdvice && relevantAdvice.length > 0) {
      prompt += `**Relevant Financial Advice:**\n`;
      relevantAdvice.forEach((advice, index) => {
        prompt += `${index + 1}. [${advice.domain}] ${advice.guidance}\n`;
      });
      prompt += `\n`;
    }

    // Relevant Products
    if (relevantProducts && relevantProducts.length > 0) {
      prompt += `**Relevant Old Mutual Products:**\n`;
      relevantProducts.forEach((product, index) => {
        prompt += `${index + 1}. ${product.product} (${product.pillar})\n`;
      });
      prompt += `\n`;
    }

    return prompt;
  }
}

// Export singleton instance
export const deepseek = new DeepSeekService();
