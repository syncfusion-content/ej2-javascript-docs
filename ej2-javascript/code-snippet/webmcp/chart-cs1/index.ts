import { Chart, Category, ColumnSeries, LineSeries, Legend, Selection } from '@syncfusion/ej2-charts';
import { WebMcp, ChartWebMcp } from '@syncfusion/ej2-webmcp';

Chart.Inject(Category, ColumnSeries, LineSeries, Legend, Selection);
const control: Chart = new Chart({
    primaryXAxis: { valueType: 'Category' },
    title: 'Monthly sales',
    series: [{
        type: 'Column', name: 'Sales', xName: 'month', yName: 'sales',
        dataSource: [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }]
    }]
});
control.appendTo('#control');

WebMcp.Inject(ChartWebMcp);
WebMcp.register(control, {
    name: 'chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
        Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
