var control = new ej.imageeditor.ImageEditor({
    height: '420px',
    created: function () { control.open('https://ej2.syncfusion.com/demos/src/image-editor/images/bridge.png'); }
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.ImageEditorWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'image',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['imageeditor.image.read', 'imageeditor.redactions.read', 'imageeditor.shapes.read', 'imageeditor.view.update'],
        Editor: ['imageeditor.history.update', 'imageeditor.image.export', 'imageeditor.image.open', 'imageeditor.image.read', 'imageeditor.image.reset', 'imageeditor.image.update', 'imageeditor.redactions.delete', 'imageeditor.redactions.read', 'imageeditor.redactions.update', 'imageeditor.shapes.delete', 'imageeditor.shapes.read', 'imageeditor.shapes.update', 'imageeditor.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
