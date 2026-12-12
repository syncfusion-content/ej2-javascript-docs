import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Does not render the built-in button.
    showButton: false,
    // Opens the popup below the custom trigger.
    relateTo: '#emoji-trigger'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');

// Opens or closes the popup from the custom trigger.
document.getElementById('emoji-trigger').onclick = (): void => {
    emojiPicker.toggle();
};
