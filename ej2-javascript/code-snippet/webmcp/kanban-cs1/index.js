var control = new ej.kanban.Kanban({
    dataSource: [
        { Id: 'Task 1', Status: 'Open', Summary: 'Analyze the new requirements' },
        { Id: 'Task 2', Status: 'InProgress', Summary: 'Fix the login issue' },
        { Id: 'Task 3', Status: 'Close', Summary: 'Update the release notes' }
    ],
    keyField: 'Status',
    columns: [
        { headerText: 'To Do', keyField: 'Open' },
        { headerText: 'In Progress', keyField: 'InProgress' },
        { headerText: 'Done', keyField: 'Close' }
    ],
    cardSettings: { headerField: 'Id', contentField: 'Summary' }
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.KanbanWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'kanban',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['kanban.cards.read', 'kanban.dialog.update', 'kanban.view.update'],
        Editor: ['kanban.cards.create', 'kanban.cards.delete', 'kanban.cards.read', 'kanban.cards.update', 'kanban.columns.create', 'kanban.columns.delete', 'kanban.dialog.update', 'kanban.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
