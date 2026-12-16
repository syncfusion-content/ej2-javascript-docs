import { RangeNavigator, DateTime, AreaSeries, PeriodSelector } from '@syncfusion/ej2-charts';
import { WebMcp, RangeNavigatorWebMcp } from '@syncfusion/ej2-webmcp';

RangeNavigator.Inject(DateTime, AreaSeries, PeriodSelector);
const control: RangeNavigator = new RangeNavigator({
    valueType: 'DateTime',
    series: [{
        type: 'Area', xName: 'x', yName: 'y',
        dataSource: Array.apply(null, Array(90)).map((v: unknown, i: number) => {
            return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
        })
    }]
});
control.appendTo('#control');

WebMcp.Inject(RangeNavigatorWebMcp);
WebMcp.register(control, {
    name: 'range-selector',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
        Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
