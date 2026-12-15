import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Adds a custom class to the button and the popup.
    cssClass: 'e-custom-picker'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
