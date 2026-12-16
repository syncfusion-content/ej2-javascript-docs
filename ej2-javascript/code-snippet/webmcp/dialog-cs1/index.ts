import { Dialog } from '@syncfusion/ej2-popups';
import { WebMcp, DialogWebMcp } from '@syncfusion/ej2-webmcp';

const control: Dialog = new Dialog({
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

WebMcp.Inject(DialogWebMcp);
WebMcp.register(control, {
    name: 'dialog',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
        Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
