// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    // Does not render the built-in button.
    showButton: false,
    // Opens the popup below the custom trigger.
    relateTo: '#emoji-trigger'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');

// Opens or closes the popup from the custom trigger.
document.getElementById('emoji-trigger').onclick = function () {
    emojiPicker.toggle();
};
