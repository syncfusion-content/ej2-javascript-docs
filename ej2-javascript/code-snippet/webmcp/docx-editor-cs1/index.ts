import { DocumentEditor, Editor, Selection, Search, EditorHistory, SfdtExport } from '@syncfusion/ej2-documenteditor';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';

DocumentEditor.Inject(Editor, Selection, Search, EditorHistory, SfdtExport);
const control: DocumentEditor = new DocumentEditor({
    height: '400px',
    isReadOnly: false,
    enableEditor: true,
    enableSelection: true,
    enableSearch: true,
    enableEditorHistory: true,
    enableSfdtExport: true
});
control.appendTo('#control');

WebMcp.Inject(DocumentEditorWebMcp);
WebMcp.register(control, {
    name: 'docx-editor',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
        Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
