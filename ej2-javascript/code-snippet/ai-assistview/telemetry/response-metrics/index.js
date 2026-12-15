ej.base.enableRipple(true);

// Initializes the AI Assist control with response metrics shown under each response
var aiAssistView = new ej.interactivechat.AIAssistView({
    promptPlaceholder: 'Type a message...',
    showResponseMetrics: true,
    promptRequest: function () {
        setTimeout(function () {
            var response = 'Response metrics show how long this answer took and how many tokens it used.';
            aiAssistView.addPromptResponse(response, true, {
                usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
                timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
            });
        }, 1000);
    }
});

// Render initialized AI Assist.
aiAssistView.appendTo('#aiAssistView');
