import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';

let quoteAIAssistView: AIAssistView = new AIAssistView({
    promptRequest: onPromptRequest,
    promptSuggestions: ['How do I quote part of an answer?']
});

function onPromptRequest(args: PromptRequestEventArgs): void {
    setTimeout(() => {
        let defaultResponse: string = 'Quote reply lets you select part of an answer and quote it in your next prompt. Select the text, then choose Quote in reply or press Alt+Q.';
        quoteAIAssistView.addPromptResponse(defaultResponse, true);
    }, 1000);
}

quoteAIAssistView.appendTo('#aiAssistView');
