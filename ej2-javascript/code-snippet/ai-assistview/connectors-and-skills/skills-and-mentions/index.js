ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    promptPlaceholder: 'Type @ for connectors or / for skills',
    skills: [
        { id: 'explain', name: 'Explain simply', description: 'Explains a topic for a newcomer.', instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.' },
        { id: 'code-review', name: 'Code reviewer', description: 'Reviews code for bugs, security and readability.', instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.' }
    ],
    promptRequest: function (args) {
        setTimeout(function () {
            var mentions = args.mentions && args.mentions.length ? args.mentions.join(', ') : 'none';
            aiAssistView.addPromptResponse('Mentions in this prompt: ' + mentions + '.');
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
