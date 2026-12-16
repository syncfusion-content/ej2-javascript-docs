import { QueryBuilder } from '@syncfusion/ej2-querybuilder';
import { WebMcp, QueryBuilderWebMcp } from '@syncfusion/ej2-webmcp';

const control: QueryBuilder = new QueryBuilder({
    columns: [
        { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
        { field: 'City', label: 'City', type: 'string' }
    ],
    rule: { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] }
});
control.appendTo('#control');

WebMcp.Inject(QueryBuilderWebMcp);
WebMcp.register(control, {
    name: 'query-builder',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
        Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
});
