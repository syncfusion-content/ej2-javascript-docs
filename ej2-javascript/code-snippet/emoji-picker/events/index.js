// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    created: function () {
        console.log('created');
    },
    beforeOpen: function (args) {
        console.log('beforeOpen', args);
    },
    open: function (args) {
        console.log('open', args);
    },
    beforeClose: function (args) {
        console.log('beforeClose', args);
    },
    close: function (args) {
        console.log('close', args);
    },
    select: function (args) {
        console.log('select', args);
    },
    search: function (args) {
        console.log('search', args);
    },
    destroyed: function () {
        console.log('destroyed');
    }
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
