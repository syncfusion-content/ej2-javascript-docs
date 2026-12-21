---
layout: post
title: Prompt Input in ##Platform_Name## AI AssistView | Syncfusion®
description: "Reference for the Prompt Input primitive: attachments, context items, toolbar items, dictation and sending for ##Platform_Name## applications."
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Prompt Input primitive in ##Platform_Name## AI AssistView

The Prompt Input is a standalone primitive for writing and sending a prompt. It holds the text, file attachments, context items and toolbar items, supports dictation, and reports when a prompt is sent or stopped.

## When to use

Use the Prompt Input when you build your own composer, or when you need the prompt editor without the rest of the AI AssistView. The AI AssistView prompt input is described in [Assist View](../assist-view.md) and [File Attachments](../file-attachments.md).

The example below uses the Prompt Input as a composer. Type a message and press Enter to send it. The `beforeSend` event adds the message to the thread above the input.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/primitives/prompt-input/basic/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/prompt-input/basic/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/prompt-input/basic" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/primitives/prompt-input/basic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/prompt-input/basic/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/prompt-input/basic" %}
{% endif %}

## Properties

The properties that configure the Prompt Input attachments, context, toolbar items and dictation.

| Property | Type | Default | Description |
|---|---|---|---|
| `attachments` | `PromptInputAttachment[]` | `[]` | Attached files. Each has an `id`, `name`, `type`, `size`, `status` (`PromptInputAttachmentStatus`), `progress`, `url`, `previewUrl` and `errorText`. |
| `contextItems` | `PromptInputContextItem[]` | `[]` | Context shown with the prompt. Each has an `id`, `kind`, `label`, `value`, `iconCss`, `removable` and `persistent`. |
| `toolbarItems` | `PromptInputToolbarItem[]` | `[]` | Toolbar items. Each has an `id`, `text`, `iconCss`, `tooltip`, `align` (`Start` or `End`), `toggle`, `pressed` and `disabled`. |
| `fileIconCss` | `{ [extension: string]: string }` | `null` | Icon CSS classes for file extensions. |
| `dictationSettings` | `PromptInputDictationSettings` | `{}` | Dictation settings: `lang` and a `provider`. |

## Events

The events that the Prompt Input fires when the text, attachments, context or dictation change, or a prompt is sent or stopped.

| Event | Fires when |
|---|---|
| `valueChange` | The prompt text changes. |
| `beforeSend` | A prompt is about to be sent; it can be canceled. |
| `beforeStop` | A response is about to be stopped; it can be canceled. |
| `attachmentAdd` / `attachmentRemove` | A file is added or removed. |
| `attachmentPreview` | The user previews an attached file. |
| `attachmentRejected` | A file is rejected. |
| `contextRemove` | A context item is removed. |
| `toolbarItemClick` | A toolbar item is clicked. |
| `dictationStart` / `dictationEnd` | Dictation starts or ends. |
| `created` | The primitive has been rendered. |

## Methods

The methods that send, stop, clear and manage the prompt, its attachments and dictation.

| Method | Description |
|---|---|
| `send()` | Sends the prompt. It returns `false` when the send is canceled. |
| `stop()` | Stops the response in progress. |
| `clear()` | Clears the prompt text. |
| `focusInput()` | Moves the focus to the prompt text. |
| `addFiles(files)` | Adds files to the attachments. |
| `updateAttachment(id, changes)` | Updates an attachment. |
| `removeAttachment(id)` | Removes an attachment. |
| `getPayload()` | Returns the prompt text, attachments and context. |
| `startDictation()` / `stopDictation(insert?)` | Starts or stops dictation. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Assist View](../assist-view.md) describes the prompt input of the AI AssistView.
- [File Attachments](../file-attachments.md) describes attachments in the AI AssistView.
