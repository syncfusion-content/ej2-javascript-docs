import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    agentModeSettings: {
        enable: true,
        selectedMode: 'Ask',
        customAgents: [
            { id: 'writer', name: 'Writer', description: 'Drafts and edits text.', instructions: 'Answer as a careful technical writer.' }
        ]
    },
    promptPlaceholder: 'Type a message...',
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Agent modes choose how the assistant handles a prompt. Ask answers questions, Plan researches an approach before changes, and Agent carries out tasks.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
