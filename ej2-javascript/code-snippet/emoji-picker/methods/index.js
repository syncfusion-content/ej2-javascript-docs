// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker();

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');

document.getElementById('show-btn').onclick = function () {
    emojiPicker.show();
};
document.getElementById('hide-btn').onclick = function () {
    emojiPicker.hide();
};
document.getElementById('toggle-btn').onclick = function () {
    emojiPicker.toggle();
};
