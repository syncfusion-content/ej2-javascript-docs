import { AgentActivityPrimitive } from '@syncfusion/ej2-interactive-chat';

let activity: AgentActivityPrimitive = new AgentActivityPrimitive({
    agentName: 'Support agent',
    runId: 'run-1042',
    status: 'Running',
    activity: 'Looking up order 1042',
    allowPause: true,
    allowStop: true,
    steps: [
        { id: 'search', label: 'Search the help center', status: 'Completed' },
        { id: 'order', label: 'Check order history', status: 'Active' },
        { id: 'reply', label: 'Draft the reply', status: 'Pending' }
    ],
    pause: (): void => {
        activity.setProperties({ status: 'Paused' });
    },
    resume: (): void => {
        activity.setProperties({ status: 'Running' });
    },
    stop: (): void => {
        activity.setProperties({ status: 'Cancelled' });
    }
});

activity.appendTo('#placeholder');
