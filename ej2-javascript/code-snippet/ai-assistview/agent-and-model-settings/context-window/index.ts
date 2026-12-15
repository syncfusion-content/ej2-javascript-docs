import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    promptPlaceholder: 'Type a message...',
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'The prompt input shows how much of the model\'s context window the conversation uses. Send a few more prompts and the indicator grows as the conversation gets longer.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
