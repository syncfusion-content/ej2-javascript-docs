import { ModelSelectorPrimitive } from '@syncfusion/ej2-interactive-chat';

let selector: ModelSelectorPrimitive = new ModelSelectorPrimitive({
    models: [
        { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
        { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
    ],
    value: 'sonnet',
    thinking: 'Med',
    change: (args: any): void => {
        console.log('Selected model: ' + args.model);
    }
});

selector.appendTo('#placeholder');
