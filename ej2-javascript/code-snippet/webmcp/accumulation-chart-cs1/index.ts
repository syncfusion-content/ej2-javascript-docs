import { AccumulationChart, AccumulationLegend, AccumulationSelection, Export } from '@syncfusion/ej2-charts';
import { WebMcp, AccumulationChartWebMcp } from '@syncfusion/ej2-webmcp';

AccumulationChart.Inject(AccumulationLegend, AccumulationSelection, Export);
const control: AccumulationChart = new AccumulationChart({
    title: 'Sales by region',
    series: [{
        xName: 'region', yName: 'sales',
        dataSource: [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }]
    }]
});
control.appendTo('#control');

WebMcp.Inject(AccumulationChartWebMcp);
WebMcp.register(control, {
    name: 'accumulation-chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
        Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
