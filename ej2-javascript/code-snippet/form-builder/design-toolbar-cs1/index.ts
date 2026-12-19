import { FormBuilder } from '@syncfusion/ej2-form-builder';

const formBuilder: FormBuilder = new FormBuilder({
    designToolbarSettings: {
        orientation: 'Vertical',
        position: 'TopRight'
    }
});

formBuilder.appendTo('#formbuilder');
