import { EmojiPicker, EmojiSelectEventArgs } from '@syncfusion/ej2-emoji-picker';

let textarea: HTMLTextAreaElement = document.getElementById('message') as HTMLTextAreaElement;
let start: number = 0;
let end: number = 0;

// Stores the caret position before the focus moves to the popup.
textarea.addEventListener('blur', (): void => {
    start = textarea.selectionStart;
    end = textarea.selectionEnd;
});

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    // Inserts the selected emoji at the stored caret position.
    select: (args: EmojiSelectEventArgs): void => {
        textarea.setRangeText(args.item.value, start, end, 'end');
        start = end = textarea.selectionStart;
    },
    // Moves the focus back to the text area.
    focusOnClose: false,
    close: (): void => {
        textarea.focus();
    }
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
