import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Hides the search box in the popup.
    enableSearch: false
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
