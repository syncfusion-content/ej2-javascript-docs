var HOUR = 3600000;
var DAY = 24 * HOUR;
var conversations = [
    { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
    { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
    { id: 'c3', title: 'Weekly report draft', updatedAt: Date.now() - 3 * DAY },
    { id: 'c4', title: 'Old budget notes', updatedAt: Date.now() - 40 * DAY, archived: true }
];

var manager = new ej.interactivechat.ConversationManagerPrimitive({
    conversations: conversations,
    activeId: 'c2',
    headerTitle: 'Contoso Copilot',
    select: function (args) {
        manager.activeId = args.id;
    },
    rename: function (args) {
        conversations = conversations.map(function (item) {
            return item.id === args.id ? { id: item.id, title: args.title, updatedAt: Date.now(), pinned: item.pinned, archived: item.archived } : item;
        });
        manager.conversations = conversations.slice();
    },
    delete: function (args) {
        conversations = conversations.filter(function (item) {
            return args.ids.indexOf(item.id) === -1;
        });
        manager.conversations = conversations.slice();
    }
});

manager.appendTo('#placeholder');
