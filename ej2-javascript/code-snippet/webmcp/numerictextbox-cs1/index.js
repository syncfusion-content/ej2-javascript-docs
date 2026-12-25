var control = new ej.inputs.NumericTextBox({
    value: 10,
    min: 0,
    max: 100,
    step: 5,
    placeholder: 'Quantity',
    width: '250px'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.NumericTextBoxWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'quantity',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['numerictextbox.value.read'],
        Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
    },
    fields: { value: 'public' },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
