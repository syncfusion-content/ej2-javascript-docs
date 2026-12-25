import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { WebMcp, NumericTextBoxWebMcp } from '@syncfusion/ej2-webmcp';

const control: NumericTextBox = new NumericTextBox({
    value: 10,
    min: 0,
    max: 100,
    step: 5,
    placeholder: 'Quantity',
    width: '250px'
});
control.appendTo('#control');

WebMcp.Inject(NumericTextBoxWebMcp);
WebMcp.register(control, {
    name: 'quantity',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['numerictextbox.value.read'],
        Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
    },
    fields: { value: 'public' },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
