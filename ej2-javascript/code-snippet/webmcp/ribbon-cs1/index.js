var control = new ej.ribbon.Ribbon({
    tabs: [{
        header: 'Home',
        groups: [{
            header: 'Clipboard',
            collections: [{ items: [
                { id: 'cut', type: 'Button', buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' } },
                { id: 'copy', type: 'Button', buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' } }
            ] }]
        }]
    }]
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.RibbonWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'ribbon',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['ribbon.groups.read', 'ribbon.groups.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update'],
        Editor: ['ribbon.groups.create', 'ribbon.groups.delete', 'ribbon.groups.read', 'ribbon.groups.update', 'ribbon.items.create', 'ribbon.items.delete', 'ribbon.items.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
