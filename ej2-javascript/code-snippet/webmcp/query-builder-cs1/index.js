var control = new ej.querybuilder.QueryBuilder({
    columns: [
        { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
        { field: 'City', label: 'City', type: 'string' }
    ],
    rule: { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] }
});
control.appendTo('#control');

ej.webmcp.WebMcp.Inject(ej.webmcp.QueryBuilderWebMcp);
ej.webmcp.WebMcp.register(control, {
    name: 'query-builder',
    context: function () { return { userId: 'u-101', roles: ['Reader'] }; },
    rolePermissions: {
        Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
        Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
    },
    onApprove: function (request) { return confirm('Allow ' + request.tool + '?'); }
});
