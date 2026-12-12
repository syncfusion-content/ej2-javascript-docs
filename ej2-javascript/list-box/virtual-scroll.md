---
layout: post
title: Virtualization in ##Platform_Name## ListBox | Syncfusion
description: Render large Syncfusion ##Platform_Name## ListBox datasets efficiently with enableVirtualization, loading items while scrolling.
platform: ej2-javascript
control: Virtualization
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Virtualization in ##Platform_Name## ListBox

Virtualization improves the performance of the ListBox when working with large datasets. Instead of rendering all items at once, the ListBox renders only the items that are visible within the specified height and dynamically loads additional items as scrolling occurs. This approach reduces the number of DOM elements and helps maintain smooth scrolling and better responsiveness.

During initial rendering, the ListBox loads only the items required to fill the visible area. As the user scrolls, additional items are loaded on demand, while the existing list elements are reused to display new content. By recycling DOM elements internally, virtualization minimizes memory usage and improves rendering efficiency, even when the data source contains thousands of records.

Virtualization requires three settings:

1. Module injection: `ListBox.Inject(VirtualScroll)` at the application level.
2. The [`enableVirtualization`](https://ej2.syncfusion.com/javascript/documentation/api/list-box/index-default) property, set to `true`.
3. The [`height`](https://ej2.syncfusion.com/javascript/documentation/api/list-box/index-default#height) property. The height determines how many items are visible, and therefore how many items the ListBox renders at one time.

The following example demonstrates the listbox with enable virtualization.

{% if page.publishingplatform == "typescript" %}

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/list-box/virtual-scroll/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/list-box/virtual-scroll/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/list-box/virtual-scroll" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/list-box/virtual-scroll/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/list-box/virtual-scroll/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/list-box/virtual-scroll" %}
{% endif %}
