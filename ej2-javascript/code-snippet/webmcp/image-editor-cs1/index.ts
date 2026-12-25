import { ImageEditor } from '@syncfusion/ej2-image-editor';
import { WebMcp, ImageEditorWebMcp } from '@syncfusion/ej2-webmcp';

const control: ImageEditor = new ImageEditor({
    height: '420px',
    created: () => control.open('https://ej2.syncfusion.com/demos/src/image-editor/images/bridge.png')
});
control.appendTo('#control');

WebMcp.Inject(ImageEditorWebMcp);
WebMcp.register(control, {
    name: 'image',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['imageeditor.image.read', 'imageeditor.redactions.read', 'imageeditor.shapes.read', 'imageeditor.view.update'],
        Editor: ['imageeditor.history.update', 'imageeditor.image.export', 'imageeditor.image.open', 'imageeditor.image.read', 'imageeditor.image.reset', 'imageeditor.image.update', 'imageeditor.redactions.delete', 'imageeditor.redactions.read', 'imageeditor.redactions.update', 'imageeditor.shapes.delete', 'imageeditor.shapes.read', 'imageeditor.shapes.update', 'imageeditor.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
