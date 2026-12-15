import { AIAssistView, CheckpointRestoreEventArgs, PromptRequestEventArgs, ResponseWriter } from '@syncfusion/ej2-interactive-chat';
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);

let readme: string = 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.';
let snapshots: { [key: string]: string } = {};
let snapshotCount: number = 0;

function applyEdit(writer: ResponseWriter, change: string, text: string): void {
    let before: string = readme;
    snapshotCount += 1;
    let id: string = 'readme-' + snapshotCount;
    snapshots[id] = before;
    writer.addCheckpoint('Before: ' + change, id);
    readme = text;
    writer.addDiff({ path: 'README.md', before: before, after: text });
}

let aiAssistView: AIAssistView = new AIAssistView({
    promptSuggestions: ['Rewrite the title of the README'],
    showCheckpoints: true,
    promptRequest: (args: PromptRequestEventArgs) => {
        let writer: ResponseWriter = args.responseWriter;
        if ((args.prompt || '').toLowerCase().indexOf('title') !== -1) {
            applyEdit(writer, 'rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
        }
        setTimeout(() => {
            writer.addPromptResponse('I rewrote the title of the README. Choose Restore on the checkpoint to put the previous text back.', true);
        }, 1000);
    },
    checkpointRestore: (args: CheckpointRestoreEventArgs) => {
        let saved: string = snapshots[args.checkpointId];
        if (saved === undefined) {
            args.cancel = true;
            return;
        }
        readme = saved;
    }
});
aiAssistView.appendTo('#aiAssistView');
