// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    // Renders each item with a custom element.
    itemTemplate: '<span class="e-custom-emoji" title="${name}">${value}</span>'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
