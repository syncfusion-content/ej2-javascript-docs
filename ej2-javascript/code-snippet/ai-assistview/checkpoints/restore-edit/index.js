ej.base.enableRipple(true);

var readme = 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.';
var snapshots = {};
var snapshotCount = 0;

function applyEdit(writer, change, text) {
    var before = readme;
    snapshotCount += 1;
    var id = 'readme-' + snapshotCount;
    snapshots[id] = before;
    writer.addCheckpoint('Before: ' + change, id);
    readme = text;
    writer.addDiff({ path: 'README.md', before: before, after: text });
}

var aiAssistView = new ej.interactivechat.AIAssistView({
    promptSuggestions: ['Rewrite the title of the README'],
    showCheckpoints: true,
    promptRequest: function (args) {
        var writer = args.responseWriter;
        if ((args.prompt || '').toLowerCase().indexOf('title') !== -1) {
            applyEdit(writer, 'rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
        }
        setTimeout(function () {
            writer.addPromptResponse('I rewrote the title of the README. Choose Restore on the checkpoint to put the previous text back.', true);
        }, 1000);
    },
    checkpointRestore: function (args) {
        var saved = snapshots[args.checkpointId];
        if (saved === undefined) {
            args.cancel = true;
            return;
        }
        readme = saved;
    }
});
aiAssistView.appendTo('#aiAssistView');
