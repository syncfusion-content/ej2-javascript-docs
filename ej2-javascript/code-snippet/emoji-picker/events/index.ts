import { EmojiPicker, EmojiPickerBeforeOpenCloseEventArgs, EmojiPickerOpenCloseEventArgs, EmojiSearchEventArgs, EmojiSelectEventArgs } from '@syncfusion/ej2-emoji-picker';

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    created: (): void => {
        console.log('created');
    },
    beforeOpen: (args: EmojiPickerBeforeOpenCloseEventArgs): void => {
        console.log('beforeOpen', args);
    },
    open: (args: EmojiPickerOpenCloseEventArgs): void => {
        console.log('open', args);
    },
    beforeClose: (args: EmojiPickerBeforeOpenCloseEventArgs): void => {
        console.log('beforeClose', args);
    },
    close: (args: EmojiPickerOpenCloseEventArgs): void => {
        console.log('close', args);
    },
    select: (args: EmojiSelectEventArgs): void => {
        console.log('select', args);
    },
    search: (args: EmojiSearchEventArgs): void => {
        console.log('search', args);
    },
    destroyed: (): void => {
        console.log('destroyed');
    }
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
