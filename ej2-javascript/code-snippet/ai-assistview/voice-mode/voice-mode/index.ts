import { AIAssistView, AssistEventArgs, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';

let voiceSettings: { enable: boolean, language: string, speechRate: number, silenceTimeout: number } = { enable: true, language: 'en-US', speechRate: 1, silenceTimeout: 1200 };

let voiceAIAssistView: AIAssistView = new AIAssistView({
    promptPlaceholder: 'Type a message...',
    voiceSettings: voiceSettings,
    voiceModeChange: onVoiceModeChange,
    promptRequest: onPromptRequest
});

function onPromptRequest(args: PromptRequestEventArgs): void {
    setTimeout(() => {
        let response: string = 'Voice mode listens, sends what you said when you pause, and then answers aloud.';
        voiceAIAssistView.addPromptResponse(response);
    }, 1000);
}

function onVoiceModeChange(args: AssistEventArgs): void {
    console.log(args.payload.active ? 'Voice mode started' : 'Voice mode ended');
}

voiceAIAssistView.appendTo('#aiAssistView');
