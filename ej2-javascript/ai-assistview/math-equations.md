---
layout: post
title: Math Equations in ##Platform_Name## AI AssistView | Syncfusion®
description: Render LaTeX equations in Syncfusion® ##Platform_Name## AI AssistView responses with KaTeX, and set how it loads with the libraryLoaders property.
publishingplatform: ##Platform_Name##
platform: ej2-javascript
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Math Equations in ##Platform_Name## AI AssistView

AI responses often contain formulas. The AI AssistView renders LaTeX math in responses with KaTeX, so equations are shown as formatted mathematics instead of raw markup.

## Writing math in responses

Math is written in LaTeX in the response text, and the AI AssistView renders it with KaTeX. Users can ask a math question, or pick a suggestion, and the answer shows the equations formatted.

This example returns an inline formula and a display equation, written in LaTeX, in a response.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/math-equations/latex-math/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/math-equations/latex-math/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/math-equations/latex-math" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/math-equations/latex-math/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/math-equations/latex-math/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/math-equations/latex-math" %}
{% endif %}

## Loading KaTeX

The [libraryLoaders](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#libraryloaders) property controls how KaTeX is loaded. By default, the library is loaded with AMD `require`, or taken from the global `katex` object when it is already on the page. Set the `katex` loader to supply the library yourself, for example when your application bundles it. If the library fails to load, the AI AssistView reports a `renderError` through the [assistEvent](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#assistevent) event with the library name.

## Related topics

- [Mermaid Diagrams](mermaid-diagrams.md) renders diagrams in responses with the same loader setting.
- [Generative UI](generative-ui.md) describes other content that a response can show.
- [Appearance](appearance.md) describes how responses are displayed.
