import { PromptInputPrimitive } from '@syncfusion/ej2-interactive-chat';

let prompt: PromptInputPrimitive = new PromptInputPrimitive({
    placeholder: 'Ask about this quarter\'s numbers',
    mode: 'Multi',
    minRows: 2,
    beforeSend: (args: any): void => {
        let thread: HTMLElement = document.getElementById('thread');
        let message: HTMLElement = document.createElement('p');
        message.textContent = args.payload.text;
        thread.appendChild(message);
        prompt.status = 'Submitted';
    }
});

prompt.appendTo('#placeholder');
