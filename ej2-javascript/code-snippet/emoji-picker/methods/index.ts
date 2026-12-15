import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker();

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');

document.getElementById('show-btn').onclick = (): void => {
    emojiPicker.show();
};
document.getElementById('hide-btn').onclick = (): void => {
    emojiPicker.hide();
};
document.getElementById('toggle-btn').onclick = (): void => {
    emojiPicker.toggle();
};
