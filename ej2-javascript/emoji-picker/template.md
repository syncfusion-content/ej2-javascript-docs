---
layout: post
title: Item template in ##Platform_Name## Emoji Picker | Syncfusion
description: Learn how to customize the rendering of the items in the Syncfusion ##Platform_Name## Emoji Picker palette with the itemTemplate property.
platform: ej2-javascript
control: Emoji Picker
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Item template in ##Platform_Name## Emoji Picker

The [`itemTemplate`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#itemtemplate) property customizes how each item is rendered in the palette. By default, the `value` of the item is shown.

The template can be a template string, the CSS selector of a template element, or a function. The item is passed to the template, so you can use its `value`, `name`, `keywords`, and `groupBy` fields.

The following example shows each item in a custom element that grows when it is hovered.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/emoji-picker/item-template/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/item-template/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/item-template/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/item-template/index" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/emoji-picker/item-template/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/item-template/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/item-template/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/item-template/index" %}

{% endif %}

> The template only changes the content of the item. The keyboard navigation, the selection, and the accessible name of the item work in the same way as for the default items.
