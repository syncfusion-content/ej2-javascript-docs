ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    promptPlaceholder: 'Type a message...',
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'The prompt input shows how much of the model\'s context window the conversation uses. Send a few more prompts and the indicator grows as the conversation gets longer.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
