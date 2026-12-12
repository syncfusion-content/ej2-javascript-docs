import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Disables the Emoji Picker.
    disabled: true
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
