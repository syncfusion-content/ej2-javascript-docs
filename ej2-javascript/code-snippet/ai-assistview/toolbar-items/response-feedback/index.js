function onPromptRequest(args) {
    setTimeout(function () {
        var defaultResponse = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
        feedbackAIAssistView.addPromptResponse(defaultResponse);
    }, 1000);
}

function onResponseFeedback(args) {
    var feedback = args.payload;
    var status = document.getElementById('feedback-status');
    if (feedback.value === 'positive') {
        status.textContent = 'Rated helpful.';
    } else if (feedback.value === 'negative') {
        status.textContent = 'Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment;
    } else {
        status.textContent = 'Rating cleared.';
    }
}

var feedbackAIAssistView = new ej.interactivechat.AIAssistView({
    enableFeedback: true,
    promptRequest: onPromptRequest,
    responseFeedback: onResponseFeedback,
    promptPlaceholder: 'Type a message...'
});

feedbackAIAssistView.appendTo('#aiAssistView');
