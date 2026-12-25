import { AutoComplete } from '@syncfusion/ej2-dropdowns';
import { WebMcp, AutoCompleteWebMcp } from '@syncfusion/ej2-webmcp';

const control: AutoComplete = new AutoComplete({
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

WebMcp.Inject(AutoCompleteWebMcp);
WebMcp.register(control, {
    name: 'fruit',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['autocomplete.items.read', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.value.read', 'autocomplete.view.update'],
        Editor: ['autocomplete.items.create', 'autocomplete.items.read', 'autocomplete.items.update', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.state.update', 'autocomplete.value.delete', 'autocomplete.value.read', 'autocomplete.value.update', 'autocomplete.view.update']
    },
    fields: { id: 'public', name: 'public' },
    allowRawDataRead: true,
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
