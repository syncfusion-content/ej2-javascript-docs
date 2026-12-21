import { FormBuilder, InlineEditing } from '@syncfusion/ej2-form-builder';

FormBuilder.Inject(InlineEditing);

const formBuilder: FormBuilder = new FormBuilder({
    enableInlineEditing: true
});

formBuilder.appendTo('#formbuilder');
