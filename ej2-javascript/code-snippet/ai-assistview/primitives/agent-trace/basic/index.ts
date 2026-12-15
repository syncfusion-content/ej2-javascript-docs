import { AgentTracePrimitive } from '@syncfusion/ej2-interactive-chat';

let trace: AgentTracePrimitive = new AgentTracePrimitive({
    traceId: 'support-1',
    title: 'Support agent run',
    spans: [
        { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
        { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
            inputTokens: 812, outputTokens: 164, cost: 0.0042, output: { content: 'I will look the order up.' } },
        { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
            input: { orderId: 1042 }, output: { status: 'delayed', carrier: 'DHL' } },
        { id: 'reply', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o-mini', provider: 'openai', startTime: 6450,
            endTime: 9000, inputTokens: 1200, outputTokens: 310, cost: 0.0031, output: { content: 'Your order is delayed.' } }
    ]
});

trace.appendTo('#placeholder');
