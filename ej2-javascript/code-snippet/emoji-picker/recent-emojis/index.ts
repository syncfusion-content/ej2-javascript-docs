import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Shows the recently selected emojis as the first category.
    showRecent: true,
    // Keeps the recent emojis in the local storage across page loads.
    enablePersistence: true
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker-recent');
