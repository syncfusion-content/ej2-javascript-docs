// The provider answers each prompt by sending text and two generated files to the response.
var provider = new ej.interactivechat.CallbackTransport(function (_request, sink) {
    var notes = ej.interactivechat.createTextFile({
        format: 'md',
        filename: 'meeting-notes.md',
        content: '# Meeting notes\n\n- Agenda: review the release plan\n- Action: send the summary to the team'
    });
    var tasks = ej.interactivechat.createTextFile({
        format: 'csv',
        filename: 'action-items.csv',
        content: 'id,task,owner\n1,Review release plan,Ana\n2,Send summary,Ben'
    });
    if (typeof notes === 'string' || typeof tasks === 'string') {
        sink.error(typeof notes === 'string' ? notes : tasks);
        sink.finish('error');
        return;
    }
    sink.text('I created the meeting notes and the action items. Select a file card to open it in the preview pane.');
    sink.file({ name: notes.name, mimeType: notes.mimeType, size: notes.size, url: notes.url });
    sink.file({ name: tasks.name, mimeType: tasks.mimeType, size: tasks.size, url: tasks.url });
    sink.finish('complete');
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    promptPlaceholder: 'Type a message...'
});

aiAssistView.appendTo('#aiAssistView');
