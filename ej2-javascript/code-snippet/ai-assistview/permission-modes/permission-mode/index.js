ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    enablePermissionMode: true,
    promptPlaceholder: 'Type a message...',
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'Permission modes control which tool actions run without asking. Choose Manual, Auto or Bypass in the permission button below the composer.';
            aiAssistView.addPromptResponse(defaultResponse);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
