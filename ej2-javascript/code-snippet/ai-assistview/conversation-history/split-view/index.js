ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    showConversationHistory: true,
    conversationStorage: 'Memory',
    promptPlaceholder: 'Type a message...',
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'Split view opens up to six conversations side by side. Drag a conversation from the history panel onto the chat area to open it in a new pane.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
