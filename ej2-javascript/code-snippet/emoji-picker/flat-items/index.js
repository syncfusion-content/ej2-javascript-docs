// Items without a groupBy value are shown in one flat grid.
var items = [
    { value: '👍', name: 'thumbs up', keywords: ['like', 'yes'] },
    { value: '❤️', name: 'red heart', keywords: ['love'] },
    { value: '😂', name: 'face with tears of joy', keywords: ['laugh'] },
    { value: '😮', name: 'face with open mouth', keywords: ['wow', 'surprise'] },
    { value: '😢', name: 'crying face', keywords: ['sad'] },
    { value: '🎉', name: 'party popper', keywords: ['celebrate', 'tada'] }
];

// Initializes the Emoji Picker control.
var emojiPicker = new ej.emojipicker.EmojiPicker({
    items: items,
    enableSearch: false,
    showRecent: false
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
