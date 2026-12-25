var control = new ej.lists.ListView({
    dataSource: [
        { id: 'l1', text: 'Reply to the support ticket' },
        { id: 'l2', text: 'Review the pull request' },
        { id: 'l3', text: 'Book the meeting room' }
    ],
    fields: { id: 'id', text: 'text' },
    showCheckBox: true
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.ListViewWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'tasks',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update'],
        Editor: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update']
    },
    fields: { id: 'public', text: 'public' },
    allowRawDataRead: true
});
