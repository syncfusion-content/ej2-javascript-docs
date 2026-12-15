---
layout: post
title: Chain of Thoughts in ##Platform_Name## AI AssistView | Syncfusion®
description: Show the model's reasoning above each answer in the Syncfusion® ##Platform_Name## AI AssistView with the showReasoning property.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Chain of Thoughts in ##Platform_Name## AI AssistView

Reasoning models think through a question before they answer. The AI AssistView can show a summary of that reasoning above the answer, so users can follow how the answer was reached.

## Showing reasoning

The [showReasoning](../api/ai-assistview#showreasoning) property specifies whether the model's reasoning summary is shown above the answer. It is `true` by default.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/chain-of-thoughts/reasoning" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/chain-of-thoughts/reasoning" %}
{% endif %}

## Providing reasoning

Each response can carry its reasoning in the `reasoning` field, which holds the reasoning summary as Markdown. The `reasoningDuration` field holds how long the model reasoned, in milliseconds. When `reasoningDuration` is not set, the reasoning reads "Thought".

The [reasoningEffort](../api/ai-assistview#reasoningeffort) property sets how much effort reasoning models spend: `minimal`, `low`, `medium` or `high`.

## Showing tool calls

Tool calls, such as web search or function calls, are shown as cards in the response when the [showToolCalls](../api/ai-assistview#showtoolcalls) property is `true`, which is the default. Use it together with `showReasoning` to show both the reasoning and the actions that led to the answer.

## Related topics

- [Assist View](assist-view.md) describes the other response settings.
- [Response Metrics](telemetry.md) describes the duration and token usage shown under each response.
