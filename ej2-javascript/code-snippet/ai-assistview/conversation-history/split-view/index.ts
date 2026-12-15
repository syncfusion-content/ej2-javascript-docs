import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    showConversationHistory: true,
    conversationStorage: 'Memory',
    promptPlaceholder: 'Type a message...',
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Split view opens up to six conversations side by side. Drag a conversation from the history panel onto the chat area to open it in a new pane.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
