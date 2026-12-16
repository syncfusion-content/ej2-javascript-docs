ej.charts.RangeNavigator.Inject(ej.charts.DateTime, ej.charts.AreaSeries, ej.charts.PeriodSelector);
var control = new ej.charts.RangeNavigator({
    valueType: 'DateTime',
    series: [{
        type: 'Area', xName: 'x', yName: 'y',
        dataSource: Array.apply(null, Array(90)).map(function (v, i) {
            return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
        })
    }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.RangeNavigatorWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'range-selector',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
        Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
