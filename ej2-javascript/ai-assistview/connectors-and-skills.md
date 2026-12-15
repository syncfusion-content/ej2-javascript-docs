---
layout: post
title: Connectors and Skills in ##Platform_Name## AI AssistView | Syncfusion®
description: Connect the Syncfusion® ##Platform_Name## AI AssistView to connectors, skills and MCP servers with the connectors, skills and mcpServers properties.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Connectors and Skills in ##Platform_Name## AI AssistView

Connectors are groups of tools that the assistant can use, such as a search service or a company system. Skills are reusable sets of instructions the user can add to a prompt. Remote MCP servers provide tools over the Model Context Protocol. The AI AssistView brings these together in the prompt input: users type `@` to pick connectors and `/` to pick skills, and they manage them in the Skills & connectors view.

## Configuring connectors

The [connectors](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#connectors) property sets the connectors the assistant can use. They appear in the `@` menu and in the Skills & connectors view, where users enable them and set tool permissions. Each connector has an `id`, a `name`, a `description`, a `status`, its `tools` and an `enabled` flag. A connector that is a remote MCP server also has a `serverUrl`. When `connectors` is empty, the connectors of the provider are used.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/connectors-and-skills/connectors" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/connectors-and-skills/connectors" %}
{% endif %}

## Configuring skills

The [skills](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#skills) property sets the skills offered with `/` in the prompt input. Each skill has an `id`, a `name`, a `description` and the `instructions` added for the model when the skill is used.

## Mentioning connectors and skills

Typing `@` in the prompt input opens the list of connectors, and typing `/` opens the list of skills. A selected skill adds its instructions to the prompt.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions" %}
{% endif %}

The [promptRequest](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#promptrequest) event passes the mentions of the prompt in the `mentions` field of its arguments, as a list of the mentioned item ids. Use it to add context for the mentioned connectors or skills when you send the prompt to your AI service.

The [promptPlaceholder](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#promptplaceholder) property sets the text shown in an empty prompt input. Use it to tell users that `@` and `/` are available.

## Connecting remote MCP servers

The [mcpServers](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#mcpservers) property lists remote MCP servers the model can use. Each server has an `id`, a `name`, a `url`, a `description`, an `authorization` value and `headers`. When it is set, it replaces the `mcpServers` option of the provider. Providers that support MCP servers, such as the OpenAI provider, use this option.

## Letting users add their own servers

When the [allowCustomConnectors](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#allowcustomconnectors) property is `true`, users can add their own remote MCP servers in the Skills & connectors view. The provider must support MCP for this option to work.

The [customConnectorAdd](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#customconnectoradd) event fires when a user adds a remote MCP server and the provider has no `connect` method. The connector is listed unless the event is canceled.

## Related topics

- [Tool Call](primitives/tool-call.md) shows a single tool call made by the assistant.
- [Permission Modes](permission-modes.md) describes the permissions and approvals that apply to connector tools.
- [Agent and Model Settings](agent-and-model-settings.md) describes the agent modes that use these tools.
- [Generative UI](generative-ui.md) describes tools that the assistant can register.
- [Assist View](assist-view.md) describes the prompt input settings.
