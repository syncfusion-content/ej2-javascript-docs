import { AgentSelectorPrimitive } from '@syncfusion/ej2-interactive-chat';

let selector: AgentSelectorPrimitive = new AgentSelectorPrimitive({
    agents: [
        { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
        { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus', capabilities: ['Web search', 'Files'] },
        { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy',
            availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
    ],
    value: 'general',
    change: (args: any): void => {
        console.log('Selected agent: ' + args.agent);
    }
});

selector.appendTo('#placeholder');
