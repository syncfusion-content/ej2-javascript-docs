import { Sankey } from '@syncfusion/ej2-charts';
import { WebMcp, SankeyWebMcp } from '@syncfusion/ej2-webmcp';

const control: Sankey = new Sankey({
    height: '350px',
    nodes: [{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }],
    links: [{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }]
});
control.appendTo('#control');

WebMcp.Inject(SankeyWebMcp);
WebMcp.register(control, {
    name: 'sankey-chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
        Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
