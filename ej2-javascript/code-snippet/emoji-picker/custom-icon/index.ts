import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Changes the icon of the Emoji Picker button.
    iconCss: 'e-custom-icon'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
