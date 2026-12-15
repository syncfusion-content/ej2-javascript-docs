---
layout: post
title: Editor integration in ##Platform_Name## Emoji Picker | Syncfusion
description: Learn how to connect the Syncfusion ##Platform_Name## Emoji Picker to a text area and insert the selected emoji at the caret position.
platform: ej2-javascript
control: Emoji Picker
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Editor integration in ##Platform_Name## Emoji Picker

The Emoji Picker does not insert the selected item by itself. Your application decides where the item goes, using the `select` event. This section shows how to insert the selected emoji at the caret position of a text area.

1. Store the caret position when the text area loses the focus, because the focus moves to the popup when it opens.
2. In the `select` event, insert `args.item.value` at the stored position with the `setRangeText` method of the text area.
3. Set the `focusOnClose` property to `false`, and move the focus back to the text area in the `close` event, so the user can continue typing.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/emoji-picker/editor-integration/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/editor-integration/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/editor-integration/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/editor-integration/index" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/emoji-picker/editor-integration/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/editor-integration/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/editor-integration/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/editor-integration/index" %}

{% endif %}

> For a content editable element, store the selection `Range` instead of the caret position, and insert a text node with the emoji into the range.
