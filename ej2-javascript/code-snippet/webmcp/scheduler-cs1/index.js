ej.schedule.Schedule.Inject(ej.schedule.Day, ej.schedule.Week, ej.schedule.Month);
var control = new ej.schedule.Schedule({
    height: '450px',
    selectedDate: new Date(2026, 3, 6),
    eventSettings: {
        dataSource: [
            { Id: 1, Subject: 'Team stand-up', StartTime: new Date(2026, 3, 6, 9, 0), EndTime: new Date(2026, 3, 6, 9, 30) },
            { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 3, 7, 11, 0), EndTime: new Date(2026, 3, 7, 12, 0) },
            { Id: 3, Subject: 'Client call', StartTime: new Date(2026, 3, 8, 15, 0), EndTime: new Date(2026, 3, 8, 16, 0) }
        ]
    }
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.ScheduleWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'scheduler',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['schedule.view.update'],
        Editor: ['schedule.events.create', 'schedule.events.delete', 'schedule.events.update', 'schedule.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
