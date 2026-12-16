import { Switch } from '@syncfusion/ej2-buttons';
import { WebMcp, SwitchWebMcp } from '@syncfusion/ej2-webmcp';

const control: Switch = new Switch({
    checked: true,
    onLabel: 'On',
    offLabel: 'Off'
});
control.appendTo('#control');

WebMcp.Inject(SwitchWebMcp);
WebMcp.register(control, {
    name: 'switch',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['switch.labels.update', 'switch.state.read'],
        Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
