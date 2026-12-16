ej.formbuilder.FormBuilder.Inject(ej.formbuilder.AIAssistance);

var defaultSuggestions = [
    'Create an Employee Registration form',
    'Create an Event Registration form for a technical conference'
];

var builder = new ej.formbuilder.FormBuilder({
    schema: {
        properties: {},
        layout: [],
        settings: {
            name: 'Untitled Form',
            width: '100%'
        }
    },
    locale: 'en-US',
    aiAssistantSettings: {
        enable: true,
        promptSuggestions: defaultSuggestions
    },
    aiAssistantPromptRequest: async function (args) {
        var response = await getAIResponse(args.prompt);

        if (args.source === 'build') {
            builder.schema = response;
            builder.addAIPromptResponse('The form is updated.', true, true);
        } else {
            builder.setPreviewFormData(response);
            builder.addAIPromptResponse('The form is filled.', true, true);
        }
    }
});

builder.appendTo('#form-builder-control');

async function getAIResponse(prompt) {
    // Implement this function using your AI service or API.
    console.log(prompt);
    return {};
}
