ej.gantt.Gantt.Inject(ej.gantt.Selection);
var control = new ej.gantt.Gantt({
    dataSource: [
        { TaskID: 1, TaskName: 'Project', StartDate: new Date('2026-04-01'), subtasks: [
            { TaskID: 2, TaskName: 'Design', StartDate: new Date('2026-04-01'), Duration: 3, Progress: 50 },
            { TaskID: 3, TaskName: 'Build', StartDate: new Date('2026-04-06'), Duration: 4, Progress: 0, Predecessor: '2FS' }
        ] }
    ],
    taskFields: {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration',
        progress: 'Progress', dependency: 'Predecessor', child: 'subtasks'
    },
    height: '350px',
    projectStartDate: new Date('2026-03-30'),
    projectEndDate: new Date('2026-04-30')
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.GanttWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'gantt-chart',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['gantt.columns.read', 'gantt.history.read', 'gantt.tasks.read', 'gantt.view.update'],
        Editor: ['gantt.columns.read', 'gantt.dependencies.update', 'gantt.history.read', 'gantt.history.update', 'gantt.tasks.create', 'gantt.tasks.delete', 'gantt.tasks.export', 'gantt.tasks.read', 'gantt.tasks.update', 'gantt.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
