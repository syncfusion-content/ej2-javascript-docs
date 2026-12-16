ej.documenteditor.DocumentEditor.Inject(ej.documenteditor.Editor, ej.documenteditor.Selection, ej.documenteditor.Search, ej.documenteditor.EditorHistory, ej.documenteditor.SfdtExport);
var control = new ej.documenteditor.DocumentEditor({
    height: '400px',
    isReadOnly: false,
    enableEditor: true,
    enableSelection: true,
    enableSearch: true,
    enableEditorHistory: true,
    enableSfdtExport: true
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.DocumentEditorWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'docx-editor',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
        Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
