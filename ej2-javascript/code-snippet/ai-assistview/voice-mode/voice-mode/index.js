var voiceSettings = { enable: true, language: 'en-US', speechRate: 1, silenceTimeout: 1200 };

var voiceAIAssistView = new ej.interactivechat.AIAssistView({
    promptPlaceholder: 'Type a message...',
    voiceSettings: voiceSettings,
    voiceModeChange: onVoiceModeChange,
    promptRequest: onPromptRequest
});

function onPromptRequest(args) {
    setTimeout(function () {
        var response = 'Voice mode listens, sends what you said when you pause, and then answers aloud.';
        voiceAIAssistView.addPromptResponse(response);
    }, 1000);
}

function onVoiceModeChange(args) {
    console.log(args.payload.active ? 'Voice mode started' : 'Voice mode ended');
}

voiceAIAssistView.appendTo('#aiAssistView');
