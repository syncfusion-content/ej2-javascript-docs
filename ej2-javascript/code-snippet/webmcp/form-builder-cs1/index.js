var control = new ej.formbuilder.FormBuilder({
    schema: {
        version: '0.1.0',
        properties: {
            email: { id: 'textbox_1', name: 'email', type: 'string', label: 'Email Address', widget: 'textbox' },
            phone: { id: 'textbox_2', name: 'phone', type: 'string', label: 'Phone', widget: 'textbox' }
        },
        layout: [{ type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'phone' }],
        settings: { name: 'Contact' }
    }
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.FormBuilderWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'form-builder',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.view.update'],
        Editor: ['formBuilder.fields.create', 'formBuilder.fields.delete', 'formBuilder.fields.update', 'formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.schema.update', 'formBuilder.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
