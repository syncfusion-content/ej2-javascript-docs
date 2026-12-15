ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    showConversationHistory: true,
    conversationStorage: 'Memory',
    promptPlaceholder: 'Type a message...',
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
