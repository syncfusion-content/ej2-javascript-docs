// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    // Shows the recently selected emojis as the first category.
    showRecent: true,
    // Keeps the recent emojis in the local storage across page loads.
    enablePersistence: true
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker-recent');
