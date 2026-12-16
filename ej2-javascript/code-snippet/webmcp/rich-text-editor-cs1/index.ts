import { RichTextEditor, Toolbar, Link, Image, HtmlEditor, QuickToolbar } from '@syncfusion/ej2-richtexteditor';
import { WebMcp, RichTextEditorWebMcp } from '@syncfusion/ej2-webmcp';

RichTextEditor.Inject(Toolbar, Link, Image, HtmlEditor, QuickToolbar);
const control: RichTextEditor = new RichTextEditor({
    value: '<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>'
});
control.appendTo('#control');

WebMcp.Inject(RichTextEditorWebMcp);
WebMcp.register(control, {
    name: 'rich-text-editor',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
        Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
