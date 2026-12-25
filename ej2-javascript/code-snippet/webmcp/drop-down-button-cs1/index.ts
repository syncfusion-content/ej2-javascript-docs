import { DropDownButton } from '@syncfusion/ej2-splitbuttons';
import { WebMcp, DropDownButtonWebMcp } from '@syncfusion/ej2-webmcp';

const control: DropDownButton = new DropDownButton({
    items: [
        { id: 'edit', text: 'Edit' },
        { separator: true },
        { id: 'delete', text: 'Delete' }
    ],
    content: 'Actions'
});
control.appendTo('#control');

WebMcp.Inject(DropDownButtonWebMcp);
WebMcp.register(control, {
    name: 'actions',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
        Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
    }
});
