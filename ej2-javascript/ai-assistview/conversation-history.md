---
layout: post
title: Conversation History in ##Platform_Name## AI AssistView | Syncfusion®
description: Show, store, select, branch and export conversations in the Syncfusion® ##Platform_Name## AI AssistView, and open several conversations side by side in split view.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Conversation History and Split View in ##Platform_Name## AI AssistView

The conversation history panel lists earlier conversations, so users can start a new chat, return to a previous one or search for it. Split view opens several of these conversations side by side.

## Showing the history panel

The [showConversationHistory](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#showconversationhistory) property shows the conversation history panel when it is `true`. The default value is `false`.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/conversation-history/conversation-history" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/conversation-history/conversation-history" %}
{% endif %}

## Providing conversations

The [conversationHistory](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#conversationhistory) property holds the earlier conversations shown in the panel. The [activeConversationId](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#activeconversationid) property holds the `id` of the conversation that is open. It is updated when the user opens another conversation.

## Storing conversations

The [conversationStorage](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#conversationstorage) property sets where conversations are kept:

| Value | Description |
|---|---|
| `Memory` | Conversations are cleared when the page reloads. |
| `LocalStorage` | Conversations are kept in this browser. |
| `Auto` | Uses `LocalStorage`. This is the default. |

To keep conversations in your own storage, such as IndexedDB or a server, set the [persistenceAdapter](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#persistenceadapter) property. When it is set, `conversationStorage` is ignored. Temporary chats are never passed to the adapter.

## Managing conversations

The following methods work with conversations from code:

- `createConversation` starts a new conversation.
- `selectConversation` opens a conversation by its `id`.
- `deleteConversation` deletes one conversation.
- `deleteAllConversations` deletes all conversations.
- `exportConversation` exports a conversation.

The [allowConversationExport](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#allowconversationexport) property controls whether a conversation can be exported as Markdown or JSON from the header. The [allowTemporaryChat](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#allowtemporarychat) property controls whether users can start a temporary conversation that is not saved.

## Branching conversations

When the [allowConversationBranching](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#allowconversationbranching) property is `true`, users can branch a conversation into a new one with Branch in new chat, and list its branches. The `forkConversation` method branches a conversation from code, and `getBranches` returns the branches of the open conversation.

## Tracking conversation changes

| Event | Fires when |
|---|---|
| `conversationChanged` | A conversation is created, selected, deleted, renamed, pinned or archived. Its `action` says which. |
| `conversationSave` | A conversation is saved. |
| `conversationsCleared` | All conversations are cleared. |
| `conversationForked` | A conversation is branched into a new one. |

## Split view

Split view arranges several open conversations in panes, so they can be compared side by side. A single conversation uses the normal chat layout, and the split grid appears when a second pane is opened.

### Opening conversations side by side

Users open a conversation in a new pane by dragging it from the conversation history onto the chat area. Each pane is a conversation with its own prompt input and responses.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/conversation-history/split-view" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/conversation-history/split-view" %}
{% endif %}

### Pane limit

A split view supports up to six panes, arranged in rows. The limit is built into the component and is not set with a property.

### Tracking view changes

The [viewChange](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#viewchange) event fires when another view is shown, including when a conversation is selected from the history panel, a new chat is started, or the view changes through [activeView](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#activeview).

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the context window indicator.
- [Budgets and Usage](budgets-and-usage.md) describes the token and cost totals of a conversation.
- [Conversation Manager primitive](primitives/conversation-manager.md) describes a standalone conversation list.
- [Custom View](custom-view.md) describes the custom views that can be shown in place of the conversation.
