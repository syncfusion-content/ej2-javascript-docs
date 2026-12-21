---
layout: post
title: Conversation Manager in ##Platform_Name## AI AssistView | Syncfusion®
description: "Reference for the Conversation Manager primitive: conversations, sections, search, branches, import and export in ##Platform_Name## applications."
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Conversation Manager primitive in ##Platform_Name## AI AssistView

The Conversation Manager is a standalone primitive that lists conversations in a sidebar. It groups them into sections such as Pinned, Recents and Archived, supports search, renaming, pinning, archiving, deleting and branching, and can import and export conversations.

## When to use

Use the Conversation Manager when you build your own conversation list or sidebar. The example below shows the Conversation Manager with a few conversations. Select a conversation to make it active, or rename or delete one. The application owns the data, so the handlers change the `conversations` array and assign it back.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/conversation-manager/basic" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/conversation-manager/basic" %}
{% endif %}

## Properties

The properties that configure the Conversation Manager conversations, search, navigation, actions and formats.

| Property | Type | Default | Description |
|---|---|---|---|
| `conversations` | `ConversationItem[]` | `[]` | Conversations listed. Each has an `id`, `title`, `preview`, `createdAt`, `updatedAt`, `pinned`, `archived`, `temporary`, `running`, `parentId`, `branchLabel`, `messageCount` and `iconCss`. |
| `activeId` | `string` | `''` | Id of the active conversation. |
| `headerTitle` | `string` | `''` | Title shown in the sidebar header. |
| `searchResults` | `ConversationSearchResult[]` | `null` | Results of the current search. |
| `expandedBranches` | `string[]` | `[]` | Ids of the expanded branches. |
| `actions` | `ConversationManagerAction[]` | `['Pin', 'Rename', 'Branch', 'Export', 'Archive', 'Restore', 'Delete']` | Actions offered for each conversation. |
| `navItems` | `ConversationNavItem[]` | `[]` | Navigation items shown in the sidebar. |
| `footerItems` | `ConversationFooterItem[]` | `[]` | Items shown in the sidebar footer. |
| `menuItems` | `ConversationFooterMenuItem[]` | `[]` | Items of the footer menu. |
| `importFormats` / `exportFormats` | `string[]` | `['.json']` / `['Markdown', 'Json']` | Formats offered for import and export. |

## Events

The events that the Conversation Manager fires when users select, change, search or import conversations.

| Event | Fires when |
|---|---|
| `select` | The user selects a conversation. |
| `create` | The user creates a conversation. |
| `rename` | The user renames a conversation. |
| `pin` / `archive` | The user pins or archives a conversation. |
| `restore` | The user restores an archived conversation. |
| `delete` / `deleteCommit` | The user deletes a conversation, and the deletion is confirmed. |
| `branch` | The user branches a conversation. |
| `search` | The user searches the conversations. |
| `sectionToggle` | A section is expanded or collapsed. |
| `import` / `export` | The user imports or exports a conversation. |
| `openChange` | The sidebar opens or closes. |
| `navItemClick` / `footerItemClick` | The user clicks a navigation or footer item. |
| `created` | The primitive has been rendered. |

## Methods

The methods that show, search, rename and destroy the Conversation Manager sidebar and its items.

| Method | Description |
|---|---|
| `show()` / `hide()` | Shows or hides the sidebar. |
| `toggle(isInteracted?)` | Toggles the sidebar. |
| `focusSearch()` / `clearSearch()` | Focuses or clears the search box. |
| `scrollToItem(id)` | Scrolls a conversation into view. |
| `startRename(id)` | Starts renaming a conversation. |
| `openImport()` | Opens the import dialog. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Assist View](../assist-view.md) describes the AI AssistView that the conversations belong to.
