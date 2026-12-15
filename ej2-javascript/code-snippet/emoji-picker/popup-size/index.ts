import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Sets the width and height of the popup.
    popupWidth: 300,
    popupHeight: '320px'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
