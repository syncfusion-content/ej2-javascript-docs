var control = new ej.charts.Sankey({
    height: '350px',
    nodes: [{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }],
    links: [{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.SankeyWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'sankey-chart',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
        Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
