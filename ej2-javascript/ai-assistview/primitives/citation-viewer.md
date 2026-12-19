---
layout: post
title: Citation Viewer in ##Platform_Name## AI AssistView | Syncfusion®
description: "Reference for the Citation Viewer primitive: sources, regions, metadata, navigation, events and methods for ##Platform_Name## applications."
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Citation Viewer primitive in ##Platform_Name## AI AssistView

The Citation Viewer is a standalone primitive that shows the sources behind an answer. It displays each source with its title, site or document, the quoted passage and optional page regions, and lets users move between sources.

## When to use

Use the Citation Viewer when an answer cites sources and users need to check them, either in the AI AssistView or in your own interface.

## Properties

The properties that configure the Citation Viewer sources, highlighted regions and metadata.

| Property | Type | Default | Description |
|---|---|---|---|
| `sources` | `CitationSource[]` | `[]` | Sources to show. Each source has an `id`, `index`, `title`, `url`, `siteName`, `iconUrl`, `documentName`, `page`, `section`, `quote`, `contextBefore`, `contextAfter`, `previewUrl`, `publishedAt` and `score`. |
| `regions` | `CitationRegion[]` | `[]` | Page regions highlighted in a source, each with `page`, `x`, `y`, `width` and `height`. |
| `metadata` | `CitationMetadataItem[]` | `[]` | Extra information shown for a source, each with a `label` and `value`. |

The Citation Viewer attaches to an element that contains an answer. The static `CitationViewerPrimitive.attach` method scans the element for `[n]` markers and replaces each marker with a citation chip. A chip links to the source with the matching `index`. The following example attaches the viewer to an answer with two markers.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/citation-viewer/basic" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/citation-viewer/basic" %}
{% endif %}

## Events

The events that the Citation Viewer fires when it opens, closes or the shown source changes.

| Event | Fires when |
|---|---|
| `beforeOpen` | The viewer is about to open. |
| `opened` | The viewer has opened. |
| `closed` | The viewer has closed, with the reason. |
| `sourceChange` | The source shown changes. |
| `sourceOpen` | The user opens the original source. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open, close, navigate and destroy the Citation Viewer.

| Method | Description |
|---|---|
| `open(index?)` | Opens the viewer at a source. |
| `close()` | Closes the viewer. |
| `next()` / `previous()` | Shows the next or previous source. |
| `showList()` | Shows the list of all sources. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Assist View](../assist-view.md) describes the AI AssistView, which shows answers with sources.
