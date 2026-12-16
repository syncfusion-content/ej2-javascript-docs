import { AIAssistance, FormBuilder } from '@syncfusion/ej2-form-builder';
import { FieldDataType } from '@syncfusion/ej2-form-renderer';

FormBuilder.Inject(AIAssistance);

const defaultSuggestions: string[] = [
    'Create an Employee Registration form',
    'Create an Event Registration form for a technical conference'
];

const builder: FormBuilder = new FormBuilder({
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
    aiAssistantPromptRequest: async (args) => {
        const response: Record<string, FieldDataType> = await getAIResponse(args.prompt);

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

async function getAIResponse(prompt: string): Promise<Record<string, FieldDataType>> {
    // Implement this function using your AI service or API.
    console.log(prompt);
    return {};
}
