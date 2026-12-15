import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    models: [
        { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast, low-cost model for everyday questions.', contextWindow: 128000 },
        { id: 'gpt-4o', name: 'GPT-4o', description: 'Stronger model for longer, detailed answers.', contextWindow: 128000 },
        { id: 'o3-mini', name: 'o3-mini', description: 'Reasoning model for step-by-step analysis.', contextWindow: 200000, reasoning: true },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast model with a large context window.', contextWindow: 1000000 }
    ],
    selectedModel: 'gpt-4o-mini',
    promptPlaceholder: 'Type a message...',
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'The model picker lets you choose the model that answers your next prompt. Each model shows its description and context window.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
