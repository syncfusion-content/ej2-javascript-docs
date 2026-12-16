var control = new ej.popups.Dialog({
    header: 'Delete file',
    content: 'Delete Report.docx? This cannot be undone.',
    showCloseIcon: true,
    width: '320px',
    target: document.body,
    buttons: [
        { buttonModel: { content: 'Delete', isPrimary: true } },
        { buttonModel: { content: 'Cancel' } }
    ]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.DialogWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'dialog',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
        Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
