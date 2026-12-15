---
layout: post
title: File Preview in ##Platform_Name## AI AssistView | Syncfusion®
description: Learn how generated files appear as file cards in the Syncfusion® ##Platform_Name## AI AssistView and which types open in the preview pane.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# File Preview in ##Platform_Name## AI AssistView

When the assistant generates a file, the response shows a file card. Clicking the card opens the file in a preview pane beside the conversation, when the file type can be previewed. The preview depends on the file's extension and MIME type, not on a property you set.

## Opening a file preview

A generated file appears in the response as a file card that shows the file name and its kind, for example `Markdown · MD`. Click the file card to open the file in the preview pane. The pane opens beside the messages and the composer, and its close button removes it.

The following example sends a generated Markdown file and a CSV file with a response. The provider passes each file to the response with `sink.file()`, and each file card opens the preview pane.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/file-preview/file-card/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/file-preview/file-card/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/file-preview/file-card" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/file-preview/file-card/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/file-preview/file-card/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/file-preview/file-card" %}
{% endif %}

## Supported file types

The table lists how each file type is handled. A type is matched by its extension first, then by its MIME type.

| Handling | File types | Behavior |
|---|---|---|
| Preview in the pane: PDF | `.pdf`, `application/pdf` | Shown in the pane. |
| Preview in the pane: image | `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.svg`, and any `image/*` type | Shown in the pane. |
| Preview in the pane: Markdown | `.md`, `.markdown`, `text/markdown` | Shown as rendered Markdown. A **Code** tab shows the source, and a **Preview** tab returns to the rendered view. |
| Preview in the pane: HTML | `.html`, `.htm`, `text/html` | Shown as a rendered page. A **Code** tab shows the source, and a **Preview** tab returns to the rendered view. |
| Preview in the pane: text | `.txt`, `.csv`, `.json`, `.log`, `.xml`, and any `text/*`, JSON or XML type | Shown as plain text. |
| Open in a new browser tab | `.docx`, `.xlsx`, `.pptx`, `.zip`, `.bin` | Opened in a new tab, not in the pane. |
| Download only | Any other type | The pane shows the message "This file type cannot be previewed. Download it to open it." Use the download action instead. |

If a file's link has expired or cannot be loaded, the preview shows a message and the file can still be downloaded.

## File types the assistant can create

The built-in create-file tool can create files in these formats: `md`, `txt`, `csv`, `json`, `xml`, `html` and `svg`. Each of these has a preview type in the table above.

## Related topics

- [File Attachments](file-attachments.md) describes how users attach files to a prompt and the limits that apply to them.
