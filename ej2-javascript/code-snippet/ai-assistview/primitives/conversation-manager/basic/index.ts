import { ConversationManagerPrimitive } from '@syncfusion/ej2-interactive-chat';

let HOUR: number = 3600000;
let DAY: number = 24 * HOUR;
let conversations: any[] = [
    { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
    { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
    { id: 'c3', title: 'Weekly report draft', updatedAt: Date.now() - 3 * DAY },
    { id: 'c4', title: 'Old budget notes', updatedAt: Date.now() - 40 * DAY, archived: true }
];

let manager: ConversationManagerPrimitive = new ConversationManagerPrimitive({
    conversations: conversations,
    activeId: 'c2',
    headerTitle: 'Contoso Copilot',
    select: (args: any): void => {
        manager.activeId = args.id;
    },
    rename: (args: any): void => {
        conversations = conversations.map((item: any): any => {
            return item.id === args.id ? { id: item.id, title: args.title, updatedAt: Date.now(), pinned: item.pinned, archived: item.archived } : item;
        });
        manager.conversations = conversations.slice();
    },
    delete: (args: any): void => {
        conversations = conversations.filter((item: any): boolean => args.ids.indexOf(item.id) === -1);
        manager.conversations = conversations.slice();
    }
});

manager.appendTo('#placeholder');
