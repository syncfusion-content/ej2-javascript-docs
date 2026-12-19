---
layout: post
title: Agent Selector in ##Platform_Name## AI AssistView | Syncfusion®
description: "Reference for the Agent Selector primitive: agents, tools, mode, display, properties, events and methods for choosing an agent in ##Platform_Name## applications."
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Agent Selector primitive in ##Platform_Name## AI AssistView

The Agent Selector is a standalone primitive that lists agents, shows whether each is available, and lets the user select one or delegate a task to it.

## When to use

Use the Agent Selector when your application offers a choice of agents outside the AI AssistView, or when you need to delegate a task to an agent from your own interface.

## Properties

The properties that configure the Agent Selector agents, selection, display and search.

| Property | Type | Default | Description |
|---|---|---|---|
| `agents` | `AgentOption[]` | `[]` | Agents offered in the selector. |
| `value` | `string` | `''` | The id of the selected agent. |
| `mode` | `Select` or `Delegate` | `Select` | Whether the selector only selects an agent or also delegates a task. |
| `display` | `Dropdown` or `List` | `Dropdown` | How the agents are shown. |
| `unavailableAgents` | `UnavailableAgentsMode` | `Disable` | How agents that are not available are shown. |
| `searchable` | `boolean` | `false` | Whether users can search the list. |
| `groupByCategory` | `boolean` | `false` | Whether agents are grouped by their `category`. |

Each `AgentOption` has an `id`, `name`, `role`, `description`, `instructions`, `model`, icon properties, `category`, `capabilities`, `tools` (`AgentTool` items with a `name` and `description`), `availability`, `availabilityText`, `lockedReason`, `hidden` and `keywords`.

The following example lists three agents. The `change` event reports the newly selected agent, and the application can store it from there.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/agent-selector/basic" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/primitives/agent-selector/basic" %}
{% endif %}

## Events

The events that the Agent Selector fires when users select, delegate or open the agent list.

| Event | Fires when |
|---|---|
| `change` | The user selects another agent. |
| `delegate` | The user delegates a task to an agent (in `Delegate` mode). |
| `unavailableSelect` | The user chooses an agent that is not available. |
| `beforeOpen` | The agent list is about to open. |
| `opened` | The agent list has opened. |
| `closed` | The agent list has closed. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open and close the Agent Selector, read the selected agent and delegate tasks.

| Method | Description |
|---|---|
| `open()` | Opens the agent list. |
| `close()` | Closes the agent list. |
| `getSelectedAgent()` | Returns the selected `AgentOption`. |
| `delegateTask(task?)` | Delegates a task to the selected agent. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Agent Trace](agent-trace.md) shows the work an agent did.
- [Model Selector](model-selector.md) chooses the model that an agent uses.
