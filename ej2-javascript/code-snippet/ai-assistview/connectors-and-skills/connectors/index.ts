import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let aiAssistView: AIAssistView = new AIAssistView({
    promptPlaceholder: 'Type @ for connectors',
    connectors: [
        {
            id: 'clock',
            name: 'World clock',
            description: 'Local time in any IANA time zone',
            status: 'connected',
            enabled: true,
            tools: [
                { id: 'get_local_time', description: 'Current date and time in an IANA time zone.', permission: 'allow' }
            ]
        }
    ],
    mcpServers: [
        {
            id: 'deepwiki',
            name: 'DeepWiki',
            url: 'https://mcp.deepwiki.com/mcp',
            description: 'Documentation of public GitHub repositories'
        }
    ],
    allowCustomConnectors: true,
    customConnectorAdd: (args: any) => {
        args.status = 'connected';
    },
    promptRequest: (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            aiAssistView.addPromptResponse('Type @ in the prompt to pick a connector. The connectors in this view are the World clock and DeepWiki.');
        }, 1000);
    }
});
aiAssistView.appendTo('#aiAssistView');
