import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    promptSuggestions: ['Draw a CI/CD pipeline as a flowchart'],
    libraryLoaders: {
        mermaid: () => System.import('mermaid')
    },
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```';
            aiAssistView.addPromptResponse(defaultResponse, true);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
