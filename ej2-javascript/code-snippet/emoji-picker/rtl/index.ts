import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Renders the Emoji Picker from right to left.
    enableRtl: true
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
