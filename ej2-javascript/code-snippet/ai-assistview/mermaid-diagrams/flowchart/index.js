ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    promptSuggestions: ['Draw a CI/CD pipeline as a flowchart'],
    libraryLoaders: {
        mermaid: function () { return Promise.resolve(window.mermaid); }
    },
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```';
            aiAssistView.addPromptResponse(defaultResponse, true);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
