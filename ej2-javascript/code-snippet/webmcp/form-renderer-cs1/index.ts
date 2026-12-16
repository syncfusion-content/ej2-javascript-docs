import { FormRenderer } from '@syncfusion/ej2-form-renderer';
import { WebMcp, FormRendererWebMcp } from '@syncfusion/ej2-webmcp';

const control: FormRenderer = new FormRenderer({
    schema: {
        version: '0.1.0',
        properties: {
            firstName: { id: 'tb_first', name: 'firstName', type: 'string', label: 'First name', widget: 'textbox', required: true },
            email: { id: 'tb_email', name: 'email', type: 'string', label: 'Email', widget: 'textbox' },
            country: { id: 'dd_country', name: 'country', type: 'string', label: 'Country', widget: 'dropdown', options: ['India', 'United States'] }
        },
        layout: [{ type: 'field', propertyId: 'firstName' }, { type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'country' }]
    },
    submit: (data: object) => console.log(data)
});
control.appendTo('#control');

WebMcp.Inject(FormRendererWebMcp);
WebMcp.register(control, {
    name: 'form-renderer',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['formRenderer.data.read', 'formRenderer.fields.read', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run'],
        Editor: ['formRenderer.data.read', 'formRenderer.data.reset', 'formRenderer.data.update', 'formRenderer.fields.read', 'formRenderer.form.submit', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
