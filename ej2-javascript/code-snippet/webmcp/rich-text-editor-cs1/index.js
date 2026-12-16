ej.richtexteditor.RichTextEditor.Inject(ej.richtexteditor.Toolbar, ej.richtexteditor.Link, ej.richtexteditor.Image, ej.richtexteditor.HtmlEditor, ej.richtexteditor.QuickToolbar);
var control = new ej.richtexteditor.RichTextEditor({
    value: '<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.RichTextEditorWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'rich-text-editor',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
        Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
