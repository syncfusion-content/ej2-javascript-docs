var control = new ej.splitbuttons.DropDownButton({
    items: [
        { id: 'edit', text: 'Edit' },
        { separator: true },
        { id: 'delete', text: 'Delete' }
    ],
    content: 'Actions'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.DropDownButtonWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'actions',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
        Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
    }
});
