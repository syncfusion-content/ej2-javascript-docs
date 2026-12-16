import { StockChart, DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export } from '@syncfusion/ej2-charts';
import { WebMcp, StockChartWebMcp } from '@syncfusion/ej2-webmcp';

StockChart.Inject(DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export);
const control: StockChart = new StockChart({
    primaryXAxis: { valueType: 'DateTime' },
    height: '400px',
    series: [{
        type: 'Candle', xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', volume: 'volume',
        dataSource: Array.apply(null, Array(60)).map((v: unknown, i: number) => {
            return { x: new Date(2026, 0, 1 + i), open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i, volume: 1000 + i };
        })
    }]
});
control.appendTo('#control');

WebMcp.Inject(StockChartWebMcp);
WebMcp.register(control, {
    name: 'stock-chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.view.update'],
        Editor: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.data.replace', 'stockChart.data.update', 'stockChart.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
