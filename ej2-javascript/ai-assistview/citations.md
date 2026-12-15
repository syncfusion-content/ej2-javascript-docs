---
layout: post
title: Citations in ##Platform_Name## AI AssistView | Syncfusion®
description: Show numbered source references in Syncfusion® ##Platform_Name## AI AssistView responses with the sources and showCitations properties and the citation viewer.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Citations in ##Platform_Name## AI AssistView

Citations link statements in an AI response to the sources they come from. When a response refers to a source with a number in square brackets, such as `[1]`, the AI AssistView renders that reference as a citation chip. Users can see the title, domain and snippet of each source, so they can check the answer against the original.

## Providing sources

The [sources](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#sources) property holds the sources cited by the response. Each source has the following fields:

| Field | Description |
|---|---|
| `title` | Title of the source. |
| `url` | Address of the source. |
| `domain` | Domain name shown with the source. |
| `snippet` | Optional excerpt from the source. |
| `index` | Optional citation number used in the text as `[n]`. When it is not set, the position of the source in `sources` (starting at 1) is used. |

## Showing citation chips

The [showCitations](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#showcitations) property controls whether `[n]` source references in responses render as citation chips. It is `true` by default.

This example passes two sources with a response, and the `[1]` and `[2]` references in the text render as citation chips.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/citations/show-citations/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/citations/show-citations/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/citations/show-citations" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/citations/show-citations/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/citations/show-citations/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/citations/show-citations" %}
{% endif %}

## Opening sources

The [confirmExternalLinks](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#confirmexternallinks) property controls whether opening a link to another site asks the user for confirmation; it is `true` by default. Domains listed in the [trustedLinkDomains](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#trustedlinkdomains) property open without that confirmation.

## Related topics

- [Citation Viewer primitive](primitives/citation-viewer.md) describes the standalone viewer API.
- [Assist View](assist-view.md) describes the other response settings.
