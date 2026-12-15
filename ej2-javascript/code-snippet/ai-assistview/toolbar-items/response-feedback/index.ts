import { AIAssistView, PromptRequestEventArgs, AssistEventArgs } from '@syncfusion/ej2-interactive-chat';

function onPromptRequest(args: PromptRequestEventArgs): void {
    setTimeout(() => {
        let defaultResponse: string = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
        feedbackAIAssistView.addPromptResponse(defaultResponse);
    }, 1000);
}

function onResponseFeedback(args: AssistEventArgs): void {
    const feedback: any = args.payload;
    const status: HTMLElement = document.getElementById('feedback-status');
    if (feedback.value === 'positive') {
        status.textContent = 'Rated helpful.';
    } else if (feedback.value === 'negative') {
        status.textContent = 'Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment;
    } else {
        status.textContent = 'Rating cleared.';
    }
}

let feedbackAIAssistView: AIAssistView = new AIAssistView({
    enableFeedback: true,
    promptRequest: onPromptRequest,
    responseFeedback: onResponseFeedback,
    promptPlaceholder: 'Type a message...'
});

feedbackAIAssistView.appendTo('#aiAssistView');
