ej.charts.StockChart.Inject(ej.charts.DateTime, ej.charts.CandleSeries, ej.charts.LineSeries, ej.charts.HiloSeries, ej.charts.SmaIndicator, ej.charts.Trendlines, ej.charts.Export);
var control = new ej.charts.StockChart({
    primaryXAxis: { valueType: 'DateTime' },
    height: '400px',
    series: [{
        type: 'Candle', xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', volume: 'volume',
        dataSource: Array.apply(null, Array(60)).map(function (v, i) {
            return { x: new Date(2026, 0, 1 + i), open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i, volume: 1000 + i };
        })
    }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.StockChartWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'stock-chart',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.view.update'],
        Editor: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.data.replace', 'stockChart.data.update', 'stockChart.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
