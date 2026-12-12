---
layout: post
title: Methods in ##Platform_Name## Emoji Picker | Syncfusion
description: Learn about the methods of the Syncfusion ##Platform_Name## Emoji Picker to open, close, and focus it, and to add recently used emojis.
platform: ej2-javascript
control: Emoji Picker
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Methods in ##Platform_Name## Emoji Picker

The following methods are available in the Emoji Picker.

| Method | Description |
|---|---|
| [`show`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#show) | Opens the popup. |
| [`hide`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#hide) | Closes the popup. |
| [`toggle`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#toggle) | Opens the popup when it is closed, and closes it when it is open. |
| [`isOpen`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#isopen) | Returns `true` when the popup is open. |
| [`focusIn`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#focusin) | Sets the focus to the Emoji Picker. |
| [`recordRecent`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#recordrecent) | Adds an item to the recently used emojis. |
| [`destroy`](https://ej2.syncfusion.com/documentation/api/emoji-picker/#destroy) | Removes the Emoji Picker and its popup from the page. |

The following example opens and closes the popup with the `show`, `hide`, and `toggle` methods.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/emoji-picker/methods/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/methods/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/methods/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/methods/index" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/emoji-picker/methods/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/methods/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/emoji-picker/methods/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/methods/index" %}

{% endif %}
