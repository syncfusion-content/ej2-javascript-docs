---
layout: post
title: Quote Reply in ##Platform_Name## AI AssistView | Syncfusion®
description: Let users quote part of an AI response in their next prompt in the Syncfusion® ##Platform_Name## AI AssistView, and set or clear it with setQuotedText.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Quote Reply in ##Platform_Name## AI AssistView

Quote reply lets users reply to a specific part of an AI response. The user selects text in an answer and chooses the quote action, or presses Alt+Q. The selected text is then quoted in the prompt input, so the next prompt refers to that part of the conversation and the model can respond to it directly.

## Quoting a response

When the user selects text in an assistant answer and chooses Quote in reply, the text is placed in the prompt as a quote. The user can then add their own question and send the prompt. Quotes longer than 800 characters are shortened, and the shortened part ends with an ellipsis (`…`).

This example answers a question about quote reply, which the user can then quote in their next prompt.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/quote-reply/quote-in-reply" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/quote-reply/quote-in-reply" %}
{% endif %}

## Setting the quote from code

The [setQuotedText](../api/ai-assistview#setquotedtext) method sets or clears the quote in reply. It takes the quoted text, or `null` to clear the quote, and an optional `sourceMessageId`. When the source message id is given, the quote links back to the answer it comes from.

## Related topics

- [Methods](methods.md) lists the other public methods of the AI AssistView.
