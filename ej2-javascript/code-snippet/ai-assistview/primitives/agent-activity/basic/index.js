var activity = new ej.interactivechat.AgentActivityPrimitive({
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
    pause: function () {
        activity.setProperties({ status: 'Paused' });
    },
    resume: function () {
        activity.setProperties({ status: 'Running' });
    },
    stop: function () {
        activity.setProperties({ status: 'Cancelled' });
    }
});

activity.appendTo('#placeholder');
