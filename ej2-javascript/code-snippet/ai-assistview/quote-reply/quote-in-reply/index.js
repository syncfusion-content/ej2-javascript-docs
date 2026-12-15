var quoteAIAssistView = new ej.interactivechat.AIAssistView({
    promptRequest: onPromptRequest,
    promptSuggestions: ['How do I quote part of an answer?']
});

function onPromptRequest(args) {
    setTimeout(function () {
        var defaultResponse = 'Quote reply lets you select part of an answer and quote it in your next prompt. Select the text, then choose Quote in reply or press Alt+Q.';
        quoteAIAssistView.addPromptResponse(defaultResponse, true);
    }, 1000);
}

quoteAIAssistView.appendTo('#aiAssistView');
