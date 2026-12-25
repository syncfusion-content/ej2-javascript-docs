---
layout: post
title: Turn tools on or off in JavaScript WebMCP | Syncfusion
description: Choose which WebMCP tools Syncfusion JavaScript (ES5) controls expose to AI assistants, make a control read-only, or disable every assistant on the page.
platform: ej2-javascript
control: WebMCP
publishingplatform: javascript
documentation: ug
domainurl: ##DomainURL##
---

# Turn tools on or off in JavaScript WebMCP

Each control exposes a default set of tools that its users' roles allow. You can expose fewer tools, turn on tools that are disabled by default, make a control read-only, or disable every AI assistant on the page.

**Disabled by default** means a tool is not exposed until you list it. Each control page lists its off-by-default tools.

## When to use it

* Your app needs only a few of a control's tools.
* You need a tool that is disabled by default, such as Diagram `clearDiagram`.
* A page should only show data, never change it.
* Users need a switch to disable the AI assistant.

## Step 1: Expose only selected tools

List the tools to expose in `enabledTools`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/webmcp/tools-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/webmcp/tools-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/webmcp/tools-cs1" %}

> The preview shows the control. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

The AI assistant now sees only these four tools.

> `enabledTools` replaces the default set. The control exposes exactly the tools you list, so to turn on a tool that is disabled by default, list it together with every other tool the control should expose.

## Step 2: Remove single tools

To keep the default set but remove a few tools, list them in `disabledTools`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
ej.webmcp.WebMcp.register(grid, {
    // ...other options
    disabledTools: ['print', 'copy']
});
{% endhighlight %}
{% endtabs %}

## Step 3: Make a control read-only

`readOnly: true` exposes only tools that read. Every change is refused, whatever the user's roles.

{% tabs %}
{% highlight js tabtitle="index.js" %}
ej.webmcp.WebMcp.register(grid, {
    // ...other options
    readOnly: true
});
{% endhighlight %}
{% endtabs %}

## Step 4: Disable all AI assistants on the page

`ej.webmcp.WebMcp.disable()` stops every tool of every control, including controls registered later. `ej.webmcp.WebMcp.enable()` resumes them. To disable only one way of connecting, pass it, such as `ej.webmcp.WebMcp.disable({ transport: 'mcp' })`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
document.getElementById('pause').onclick = function () { ej.webmcp.WebMcp.disable(); };
document.getElementById('resume').onclick = function () { ej.webmcp.WebMcp.enable(); };
{% endhighlight %}
{% endtabs %}

## Step 5: Remove a control

`register` returns a handle. Call `dispose()` on it to remove the control's tools. Destroying the control removes them too.

{% tabs %}
{% highlight js tabtitle="index.js" %}
var handle = ej.webmcp.WebMcp.register(grid, { name: 'orders' /* ...other options */ });
handle.dispose();
{% endhighlight %}
{% endtabs %}

> `register` returns `undefined` when no injected WebMCP module fits the control.

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `enabledTools` | String array | The control's default set | The exact tools to expose. Replaces the default set. |
| `disabledTools` | String array | None | Tools to remove from the set. |
| `readOnly` | Boolean | `false` | Exposes only tools that read. |

## Best practices

* Expose only the tools your users need on each page.
* Add a visible switch that calls `ej.webmcp.WebMcp.disable()`, so users can disable the AI assistant.

## Troubleshooting

**A tool you turned on does not appear:** The user's role may lack its permission, or it may need `onApprove`. See [Roles and permissions](./roles-and-permissions) and [Approvals](./approvals).

**All other tools disappeared after adding one:** `enabledTools` replaces the default set. List every tool the control should expose.

## See also

* [Roles and permissions](./roles-and-permissions)
* [Supported controls](./all-controls)
