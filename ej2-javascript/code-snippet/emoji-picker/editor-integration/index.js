var textarea = document.getElementById('message');
var start = 0;
var end = 0;

// Stores the caret position before the focus moves to the popup.
textarea.addEventListener('blur', function () {
    start = textarea.selectionStart;
    end = textarea.selectionEnd;
});

// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    // Inserts the selected emoji at the stored caret position.
    select: function (args) {
        textarea.setRangeText(args.item.value, start, end, 'end');
        start = end = textarea.selectionStart;
    },
    // Moves the focus back to the text area.
    focusOnClose: false,
    close: function () {
        textarea.focus();
    }
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
