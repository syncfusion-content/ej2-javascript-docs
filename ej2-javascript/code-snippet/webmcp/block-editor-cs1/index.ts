import { BlockEditor } from '@syncfusion/ej2-blockeditor';
import { WebMcp, BlockEditorWebMcp } from '@syncfusion/ej2-webmcp';

const control: BlockEditor = new BlockEditor({
    blocks: [
        { id: 'h1', blockType: 'Heading', properties: { level: 2 }, content: [{ contentType: 'Text', content: 'Project plan' }] },
        { id: 'p1', blockType: 'Paragraph', content: [{ contentType: 'Text', content: 'Ship the first release in April.' }] },
        { id: 'c1', blockType: 'Checklist', properties: { isChecked: true }, content: [{ contentType: 'Text', content: 'Write the specs' }] }
    ]
});
control.appendTo('#control');

WebMcp.Inject(BlockEditorWebMcp);
WebMcp.register(control, {
    name: 'block-editor',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['blockeditor.blocks.read', 'blockeditor.document.read', 'blockeditor.selection.update', 'blockeditor.settings.update'],
        Editor: ['blockeditor.blocks.create', 'blockeditor.blocks.delete', 'blockeditor.blocks.move', 'blockeditor.blocks.read', 'blockeditor.blocks.update', 'blockeditor.document.export', 'blockeditor.document.read', 'blockeditor.document.replace', 'blockeditor.selection.update', 'blockeditor.settings.update', 'blockeditor.text.format']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
