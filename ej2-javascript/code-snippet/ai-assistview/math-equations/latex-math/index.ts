import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    promptSuggestions: ['Derive the quadratic formula'],
    libraryLoaders: {
        katex: () => System.import('katex')
    },
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$\nx = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$$';
            aiAssistView.addPromptResponse(defaultResponse, true);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
