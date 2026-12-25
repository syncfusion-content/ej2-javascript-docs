var control = new ej.dropdowns.AutoComplete({
    dataSource: [
        { id: 'a', name: 'Apple' },
        { id: 'b', name: 'Banana' },
        { id: 'c', name: 'Cherry' }
    ],
    fields: { value: 'id', text: 'name' },
    value: 'a',
    placeholder: 'Choose a fruit',
    width: '250px'
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.AutoCompleteWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'fruit',
    context: function () { return { userId: 'u-101', roles: ['Editor'] }; },
    rolePermissions: {
        Reader: ['autocomplete.items.read', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.value.read', 'autocomplete.view.update'],
        Editor: ['autocomplete.items.create', 'autocomplete.items.read', 'autocomplete.items.update', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.state.update', 'autocomplete.value.delete', 'autocomplete.value.read', 'autocomplete.value.update', 'autocomplete.view.update']
    },
    fields: { id: 'public', name: 'public' },
    allowRawDataRead: true,
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
