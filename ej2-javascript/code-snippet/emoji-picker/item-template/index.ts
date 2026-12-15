import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Renders each item with a custom element.
    itemTemplate: '<span class="e-custom-emoji" title="${name}">${value}</span>'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
