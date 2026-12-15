ej.base.enableRipple(true);

var aiAssistView = new ej.interactivechat.AIAssistView({
    promptSuggestions: ['Derive the quadratic formula'],
    promptRequest: function (args) {
        setTimeout(function () {
            var defaultResponse = 'The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$';
            aiAssistView.addPromptResponse(defaultResponse, true);
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
