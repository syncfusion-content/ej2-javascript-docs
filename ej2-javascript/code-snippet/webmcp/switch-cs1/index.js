var control = new ej.buttons.Switch({
    checked: true,
    onLabel: 'On',
    offLabel: 'Off'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.SwitchWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'switch',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['switch.labels.update', 'switch.state.read'],
        Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
