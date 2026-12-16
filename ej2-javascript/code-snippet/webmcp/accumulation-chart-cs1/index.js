ej.charts.AccumulationChart.Inject(ej.charts.AccumulationLegend, ej.charts.AccumulationSelection, ej.charts.Export);
var control = new ej.charts.AccumulationChart({
    title: 'Sales by region',
    series: [{
        xName: 'region', yName: 'sales',
        dataSource: [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }]
    }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.AccumulationChartWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'accumulation-chart',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
        Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
