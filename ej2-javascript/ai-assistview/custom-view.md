---
layout: post
title: Custom Views in ##Platform_Name## AI AssistView | Syncfusion®
description: Add multiple views to the Syncfusion® ##Platform_Name## AI AssistView by choosing Assist or Custom, set names, icons, templates, and the active view.
platform: ej2-javascript
control: AI AssistView 
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Custom Views in ##Platform_Name## AI AssistView

## Adding custom views

By using the `views` property you can define the collection of different assist view models in the AI AssistView. You can customize the default and the custom views added.

### Setting view type

You can set the type of view by using the [type](../api/ai-assistview/assistViewType) property. It accepts two values such as `Assist`, and `Custom`.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { AIAssistView } from "@syncfusion/ej2-interactive-chat";
let aiAssistView: AIAssistView = new AIAssistView({
    views: [
        { type: 'Assist' },
        { type: 'Custom' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
var aiAssistView = new ej.interactivechat.AIAssistView({
    views: [
        { type: 'Assist' },
        { type: 'Custom' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% endif %}

### Setting name

You can use the [name](../api/ai-assistview/assistViewModel#name) property to specifies the header name of the `Assist` or `Custom` views in the AI AssistView.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { AIAssistView } from "@syncfusion/ej2-interactive-chat";
let aiAssistView: AIAssistView = new AIAssistView({
    views: [
        { type: 'Assist', name: "Prompt" },
        { type: 'Custom', name: 'Response' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
var aiAssistView = new ej.interactivechat.AIAssistView({
    views: [
        { type: 'Assist', name: "Prompt" },
        { type: 'Custom', name: 'Response' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% endif %}

### Setting iconCss

You can customize the view icons by using the [iconCss](../api/ai-assistview/assistViewModel#iconcss) property. When `iconCss` is empty, a default grid icon is shown for the view in the header.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { AIAssistView } from "@syncfusion/ej2-interactive-chat";
let aiAssistView: AIAssistView = new AIAssistView({
    views: [
        { type: 'Assist', name: "Prompt", iconCss: 'e-icons e-assistview-icon' },
        { type: 'Custom', name: 'Response', iconCss: 'e-icons e-comment-show' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
var aiAssistView = new ej.interactivechat.AIAssistView({
    views: [
        { type: 'Assist', name: "Prompt", iconCss: 'e-icons e-assistview-icon' },
        { type: 'Custom', name: 'Response', iconCss: 'e-icons e-comment-show' }
    ],
});
aiAssistView.appendTo('#aiAssistView');
{% endhighlight %}
{% endtabs %}

{% endif %}

The following example illustrates how types, name, and iconCss are used in a AI AssistView control.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/views/type/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/type/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/type" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/views/type/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/type/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/type" %}
{% endif %}

### Setting view template 

You can use the [viewTemplate](../api/ai-assistview/assistViewModel#viewtemplate) property to add the view content of the multiple views added in the AI AssistView.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/views/view-template/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/view-template/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/view-template" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/views/view-template/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/view-template/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/view-template" %}
{% endif %}

## Setting active view

You can use the [activeView](../api/ai-assistview#activeview) property to set the active view in the AI AssistView. By default, `activeView` is `0`, which is the conversation (the chat view).

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/views/active-view/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/active-view/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/active-view" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/views/active-view/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/views/active-view/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/views/active-view" %}
{% endif %}
