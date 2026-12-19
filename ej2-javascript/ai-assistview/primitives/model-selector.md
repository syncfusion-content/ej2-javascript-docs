---
layout: post
title: Model Selector in ##Platform_Name## AI AssistView | Syncfusion®
description: "Reference for the Model Selector primitive: models, providers, profiles, properties, events and methods for choosing a model in ##Platform_Name## applications."
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Model Selector primitive in ##Platform_Name## AI AssistView

The Model Selector is a standalone primitive that lets users choose a model, and the thinking level of that model, from a list of models grouped by provider.

## When to use

Use the Model Selector when you need a model picker outside the AI AssistView prompt input, or when you want to build your own composer. The example below places the Model Selector in a composer. Choose a model and a thinking level, then select Send.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/primitives/model-selector/basic/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/model-selector/basic/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/model-selector/basic" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/primitives/model-selector/basic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/model-selector/basic/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/model-selector/basic" %}
{% endif %}

## Properties

The properties that configure the Model Selector models, providers, profiles, thinking levels and capabilities.

| Property | Type | Default | Description |
|---|---|---|---|
| `models` | `ModelOption[]` | `[]` | Models offered in the selector. |
| `providers` | `ModelProvider[]` | `[]` | Providers that group the models. |
| `profiles` | `ModelProfile[]` | `[]` | Saved combinations of a model and a thinking level. |
| `thinkingLevels` | `string[]` | `[]` | Thinking levels offered for the models. |
| `capabilities` | `ModelCapabilityLike[]` | `[]` | Capabilities shown for each model. |
| `capabilityIconCss` | `{ [capability: string]: string }` | `null` | Icon CSS class for each capability. |

Each `ModelOption` has an `id`, `name`, `provider`, `description`, `contextWindow`, `price`, `capabilities`, `thinkingLevels`, `defaultThinking`, `lockedReason`, `hidden` setting and `keywords` (words used when searching the list), plus icon properties.

## Events

The events that the Model Selector fires when the user changes the model or thinking level, or opens the list.

| Event | Fires when |
|---|---|
| `change` | The user selects another model. |
| `thinkingChange` | The user changes the thinking level. |
| `lockedSelect` | The user chooses a model that is locked. |
| `beforeOpen` | The model list is about to open. |
| `opened` | The model list has opened. |
| `closed` | The model list has closed. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open and close the Model Selector, read the selected model and destroy it.

| Method | Description |
|---|---|
| `open()` | Opens the model list. |
| `close()` | Closes the model list. |
| `getSelectedModel()` | Returns the selected `ModelOption`. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Agent Selector](agent-selector.md) selects the agent that handles a task.
