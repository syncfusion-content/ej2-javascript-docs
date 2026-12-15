var tabs = [{
    header: "Home",
    groups: [
        {
            id: 'undo_group',
            header: 'Undo',
            groupIconCss: 'e-icons e-undo',
            collections: [
                {
                    id: 'undo_col',
                    items: [
                        {
                            id: 'undo_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'Undo', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'Undo', iconCss: 'e-icons e-undo' }
                        },
                        {
                            id: 'redo_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                            ribbonTooltipSettings: { title: 'Redo', content: 'overflowPriority: High' },
                            buttonSettings: { content: 'Redo', iconCss: 'e-icons e-redo' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'clipboard_group',
            header: 'Clipboard',
            enableGroupOverflow: true,
            groupIconCss: 'e-icons e-paste',
            collections: [
                {
                    id: 'clipboard_col',
                    items: [
                        {
                            id: 'paste_btn',
                            type: ej.ribbon.RibbonItemType.SplitButton,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                            ribbonTooltipSettings: { title: 'Paste', content: 'overflowPriority: High' },
                            splitButtonSettings: {
                                content: 'Paste',
                                iconCss: 'e-icons e-paste',
                                items: [
                                    { text: 'Keep Source Formatting' },
                                    { text: 'Merge Formatting' },
                                    { text: 'Keep Text Only' }
                                ]
                            }
                        },
                        {
                            id: 'cut_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                            ribbonTooltipSettings: { title: 'Cut', content: 'overflowPriority: Low' },
                            buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' }
                        },
                        {
                            id: 'copy_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                            ribbonTooltipSettings: { title: 'Copy', content: 'overflowPriority: OverflowFirst' },
                            buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'font_group',
            header: 'Font',
            enableGroupOverflow: true,
            groupIconCss: 'e-icons e-bold',
            collections: [
                {
                    id: 'font_col',
                    items: [
                        {
                            id: 'bold_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'Bold', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'Bold', iconCss: 'e-icons e-bold' }
                        },
                        {
                            id: 'italic_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'Italic', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'Italic', iconCss: 'e-icons e-italic' }
                        },
                        {
                            id: 'underline_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                            ribbonTooltipSettings: { title: 'Underline', content: 'overflowPriority: Medium' },
                            buttonSettings: { content: 'Underline', iconCss: 'e-icons e-underline' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'paragraph_group',
            header: 'Paragraph',
            groupIconCss: 'e-icons e-align-center',
            collections: [
                {
                    id: 'paragraph_col',
                    items: [
                        {
                            id: 'decrease_indent_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                            ribbonTooltipSettings: { title: 'Decrease Indent', content: 'overflowPriority: Low' },
                            buttonSettings: { content: 'Decrease Indent', iconCss: 'e-icons e-decrease-indent' }
                        },
                        {
                            id: 'increase_indent_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                            ribbonTooltipSettings: { title: 'Increase Indent', content: 'overflowPriority: OverflowFirst' },
                            buttonSettings: { content: 'Increase Indent', iconCss: 'e-icons e-increase-indent' }
                        },
                        {
                            id: 'paragraph_mark_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                            ribbonTooltipSettings: { title: 'Paragraph', content: 'overflowPriority: Medium' },
                            buttonSettings: { content: 'Paragraph', iconCss: 'e-icons e-paragraph' }
                        },
                        {
                            id: 'align_left_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                            ribbonTooltipSettings: { title: 'Align Left', content: 'overflowPriority: High' },
                            buttonSettings: { content: 'Align Left', iconCss: 'e-icons e-align-left' }
                        },
                        {
                            id: 'align_center_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'Align Center', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'Align Center', iconCss: 'e-icons e-align-center' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'view_group',
            header: 'View',
            groupIconCss: 'e-icons e-print',
            collections: [
                {
                    id: 'view_col',
                    items: [
                        {
                            id: 'read_mode_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                            ribbonTooltipSettings: { title: 'Read Mode', content: 'overflowPriority: Low' },
                            buttonSettings: { content: 'Read Mode', iconCss: 'e-icons e-reading-view' }
                        },
                        {
                            id: 'print_layout_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                            ribbonTooltipSettings: { title: 'Print Layout', content: 'overflowPriority: Medium' },
                            buttonSettings: { content: 'Print Layout', iconCss: 'e-icons e-print' }
                        },
                        {
                            id: 'zoom_in_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                            ribbonTooltipSettings: { title: 'Zoom In', content: 'overflowPriority: High' },
                            buttonSettings: { content: 'Zoom In', iconCss: 'e-icons e-zoom-in' }
                        },
                        {
                            id: 'zoom_out_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'Zoom Out', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'Zoom Out', iconCss: 'e-icons e-zoom-out' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'editing_overflow_group',
            header: 'Editing',
            groupIconCss: 'e-icons e-edit',
            collections: [
                {
                    id: 'editing_overflow_col',
                    items: [
                        {
                            id: 'find_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                            ribbonTooltipSettings: { title: 'Find', content: 'overflowPriority: High' },
                            buttonSettings: { content: 'Find', iconCss: 'e-icons e-search' }
                        },
                        {
                            id: 'replace_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                            ribbonTooltipSettings: { title: 'Replace', content: 'overflowPriority: Medium' },
                            buttonSettings: { content: 'Replace', iconCss: 'e-icons e-replace' }
                        },
                        {
                            id: 'select_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                            ribbonTooltipSettings: { title: 'Select', content: 'overflowPriority: Low' },
                            buttonSettings: { content: 'Select', iconCss: 'e-icons e-mouse-pointer' }
                        }
                    ]
                }
            ]
        },
        {
            id: 'insert_overflow_group',
            header: 'Insert',
            groupIconCss: 'e-icons e-table',
            collections: [
                {
                    id: 'insert_overflow_col',
                    items: [
                        {
                            id: 'table_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                            ribbonTooltipSettings: { title: 'Table', content: 'overflowPriority: OverflowFirst' },
                            buttonSettings: { content: 'Table', iconCss: 'e-icons e-table' }
                        },
                        {
                            id: 'new_comment_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                            ribbonTooltipSettings: { title: 'New Comment', content: 'overflowPriority: Critical' },
                            buttonSettings: { content: 'New Comment', iconCss: 'e-icons e-comment-add' }
                        },
                        {
                            id: 'link_btn',
                            type: ej.ribbon.RibbonItemType.Button,
                            overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                            ribbonTooltipSettings: { title: 'Link', content: 'overflowPriority: Medium' },
                            buttonSettings: { content: 'Link', iconCss: 'e-icons e-link' }
                        }
                    ]
                }
            ]
        }
    ]
}];

var ribbon = new ej.ribbon.Ribbon({
    activeLayout: "Simplified",
    tabs: tabs
});
ribbon.appendTo("#ribbon");