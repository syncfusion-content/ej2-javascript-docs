ej.filemanager.FileManager.Inject(ej.filemanager.DetailsView, ej.filemanager.NavigationPane, ej.filemanager.Toolbar);
var control = new ej.filemanager.FileManager({
    view: 'Details',
    height: '380px',
    fileSystemData: [
        { id: '0', name: 'Files', isFile: false, hasChild: true, type: '', size: 0, dateModified: '2026-04-01T10:00:00', dateCreated: '2026-04-01T10:00:00', filterPath: '' },
        { id: '1', parentId: '0', name: 'Documents', isFile: false, hasChild: false, type: '', size: 0, dateModified: '2026-04-01T10:00:00', dateCreated: '2026-04-01T10:00:00', filterPath: '\\' },
        { id: '2', parentId: '0', name: 'Report.docx', isFile: true, hasChild: false, type: '.docx', size: 1200, dateModified: '2026-04-02T10:00:00', dateCreated: '2026-04-02T10:00:00', filterPath: '\\' },
        { id: '3', parentId: '0', name: 'Budget.xlsx', isFile: true, hasChild: false, type: '.xlsx', size: 800, dateModified: '2026-04-03T10:00:00', dateCreated: '2026-04-03T10:00:00', filterPath: '\\' }
    ]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.FileManagerWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'file-manager',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['filemanager.dialog.close', 'filemanager.items.read', 'filemanager.menu.update', 'filemanager.path.read', 'filemanager.selection.update', 'filemanager.toolbar.update', 'filemanager.view.update'],
        Editor: ['filemanager.dialog.close', 'filemanager.folders.create', 'filemanager.items.delete', 'filemanager.items.download', 'filemanager.items.read', 'filemanager.items.rename', 'filemanager.items.upload', 'filemanager.menu.update', 'filemanager.path.read', 'filemanager.selection.update', 'filemanager.toolbar.update', 'filemanager.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
