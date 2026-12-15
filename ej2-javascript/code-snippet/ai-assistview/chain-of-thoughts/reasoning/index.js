var aiAssistView = new ej.interactivechat.AIAssistView({
    promptPlaceholder: 'Type a message...',
    showReasoning: true,
    showToolCalls: true,
    reasoningEffort: 'medium',
    promptRequest: function (args) {
        setTimeout(function () {
            aiAssistView.addPromptResponse('Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.', true, {
                reasoning: '- The bug fix is small and blocks users.\n- A refactor carries more risk before the fix is verified.',
                reasoningDurationMs: 3200
            });
        }, 1000);
    }
});

aiAssistView.appendTo('#aiAssistView');
