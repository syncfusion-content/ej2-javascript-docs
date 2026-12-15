import { L10n } from '@syncfusion/ej2-base';
import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

// Loads the German texts of the Emoji Picker.
L10n.load({
    'de': {
        'emojipicker': {
            emojiPicker: 'Emoji-Auswahl',
            searchEmoji: 'Emoji suchen',
            noResultsFound: 'Keine Ergebnisse gefunden',
            recentlyUsed: 'Zuletzt verwendet',
            searchResults: 'Suchergebnisse',
            resultsFound: '{0} Ergebnisse gefunden',
            emojiCategories: 'Emoji-Kategorien',
            escToClose: 'Esc zum Schließen',
            other: 'Andere'
        }
    }
});

// Initializes the Emoji Picker control.
let emojiPicker: EmojiPicker = new EmojiPicker({
    locale: 'de'
});

// Renders the Emoji Picker in the element.
emojiPicker.appendTo('#emoji-picker');
