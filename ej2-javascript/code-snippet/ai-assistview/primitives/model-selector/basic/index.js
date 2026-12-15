var selector = new ej.interactivechat.ModelSelectorPrimitive({
    models: [
        { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
        { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
    ],
    value: 'sonnet',
    thinking: 'Med',
    change: function (args) {
        console.log('Selected model: ' + args.model);
    }
});

selector.appendTo('#placeholder');
