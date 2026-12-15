import { AIAssistView } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';

enableRipple(true);

// Initializes the AI Assist control with response metrics shown under each response
let aiAssistView: AIAssistView = new AIAssistView({
    promptPlaceholder: 'Type a message...',
    showResponseMetrics: true,
    promptRequest: () => {
        setTimeout(() => {
            let response: string = 'Response metrics show how long this answer took and how many tokens it used.';
            aiAssistView.addPromptResponse(response, true, {
                usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
                timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
            });
        }, 1000);
    }
});

// Render initialized AI Assist.
aiAssistView.appendTo('#aiAssistView');
