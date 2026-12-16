ej.charts.Chart.Inject(ej.charts.Category, ej.charts.ColumnSeries, ej.charts.LineSeries, ej.charts.Legend, ej.charts.Selection);
var control = new ej.charts.Chart({
    primaryXAxis: { valueType: 'Category' },
    title: 'Monthly sales',
    series: [{
        type: 'Column', name: 'Sales', xName: 'month', yName: 'sales',
        dataSource: [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }]
    }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.ChartWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'chart',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
        Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
