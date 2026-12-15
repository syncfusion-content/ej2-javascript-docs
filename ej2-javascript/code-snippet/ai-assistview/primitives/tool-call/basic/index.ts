import { ToolCallPrimitive } from '@syncfusion/ej2-interactive-chat';

let call: ToolCallPrimitive = new ToolCallPrimitive({
    toolName: 'database_query',
    serverName: 'mcp-postgres',
    status: 'AwaitingApproval',
    input: { database: 'analytics', query: 'SELECT id, name FROM users LIMIT 3' },
    approval: { id: 'call-1', message: 'This tool runs a query on the production database.' },
    approvalResponse: (args: any): void => {
        call.setProperties({
            approval: { id: 'call-1', message: 'This tool runs a query on the production database.', approved: args.approved },
            status: args.approved ? 'Running' : 'Denied'
        });
    }
});

call.appendTo('#placeholder');
