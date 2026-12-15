import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    promptSuggestions: ['How do promises work in JavaScript?'],
    showCitations: true,
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'A promise is a value that may not be ready yet. It starts pending, then becomes fulfilled or rejected [1]. then runs on success and catch runs on failure [2].';
            aiAssistView.addPromptResponse(defaultResponse, true, {
                sources: [
                    {
                        title: 'Using promises',
                        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
                        domain: 'developer.mozilla.org',
                        snippet: 'A promise is pending until it is fulfilled or rejected.'
                    },
                    {
                        title: 'Promise.prototype.then()',
                        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then',
                        domain: 'developer.mozilla.org',
                        snippet: 'then and catch handle fulfillment and rejection.'
                    }
                ]
            });
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
