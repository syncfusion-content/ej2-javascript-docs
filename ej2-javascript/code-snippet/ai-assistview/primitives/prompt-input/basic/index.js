var prompt = new ej.interactivechat.PromptInputPrimitive({
    placeholder: 'Ask about this quarter\'s numbers',
    mode: 'Multi',
    minRows: 2,
    beforeSend: function (args) {
        var thread = document.getElementById('thread');
        var message = document.createElement('p');
        message.textContent = args.payload.text;
        thread.appendChild(message);
        prompt.status = 'Submitted';
    }
});

prompt.appendTo('#placeholder');
