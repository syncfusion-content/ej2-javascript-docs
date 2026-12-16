var control = new ej.diagrams.Diagram({
    width: '100%',
    height: '400px',
    nodes: [
        { id: 'start', offsetX: 150, offsetY: 80, width: 120, height: 50, annotations: [{ content: 'Start' }] },
        { id: 'review', offsetX: 150, offsetY: 200, width: 120, height: 50, annotations: [{ content: 'Review' }] }
    ],
    connectors: [{ id: 'link1', sourceID: 'start', targetID: 'review' }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.DiagramWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'diagram',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['diagram.content.read', 'diagram.selection.update', 'diagram.view.update'],
        Editor: ['diagram.annotations.update', 'diagram.clipboard.update', 'diagram.connectors.create', 'diagram.content.export', 'diagram.content.load', 'diagram.content.read', 'diagram.history.delete', 'diagram.history.update', 'diagram.layers.update', 'diagram.layout.update', 'diagram.nodes.create', 'diagram.objects.delete', 'diagram.objects.update', 'diagram.ports.update', 'diagram.selection.update', 'diagram.settings.update', 'diagram.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
