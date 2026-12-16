ej.pdfviewer.PdfViewer.Inject(ej.pdfviewer.Toolbar, ej.pdfviewer.Magnification, ej.pdfviewer.Navigation, ej.pdfviewer.TextSearch, ej.pdfviewer.TextSelection, ej.pdfviewer.Annotation, ej.pdfviewer.FormFields, ej.pdfviewer.FormDesigner, ej.pdfviewer.BookmarkView, ej.pdfviewer.ThumbnailView, ej.pdfviewer.Print);
var control = new ej.pdfviewer.PdfViewer({
    documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
    resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
    height: '500px'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.PdfViewerWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'pdf-viewer',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['pdfviewer.annotations.read', 'pdfviewer.document.read', 'pdfviewer.forms.read', 'pdfviewer.text.read', 'pdfviewer.view.update'],
        Editor: ['pdfviewer.annotations.delete', 'pdfviewer.annotations.read', 'pdfviewer.annotations.write', 'pdfviewer.document.export', 'pdfviewer.document.read', 'pdfviewer.forms.delete', 'pdfviewer.forms.read', 'pdfviewer.forms.write', 'pdfviewer.history.update', 'pdfviewer.pages.extract', 'pdfviewer.redaction.apply', 'pdfviewer.redaction.write', 'pdfviewer.text.read', 'pdfviewer.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
