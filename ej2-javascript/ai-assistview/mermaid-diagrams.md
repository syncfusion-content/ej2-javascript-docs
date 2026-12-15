---
layout: post
title: Mermaid Diagrams in ##Platform_Name## AI AssistView | Syncfusion®
description: Render Mermaid diagrams in Syncfusion® ##Platform_Name## AI AssistView responses as diagram cards with Diagram, Code, Copy and Open in canvas actions.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Mermaid Diagrams in ##Platform_Name## AI AssistView

A response can explain a process, a system or a relationship as a diagram. When the response contains a Mermaid code block, the AI AssistView renders it as a diagram card. Users can view the diagram, see the Mermaid source, copy it, or open it in the canvas.

## Supported Diagram Types

A diagram is written as a fenced code block in the response, with `mermaid` as the language of the block. The block holds Mermaid source. Supports flowcharts, sequence diagrams, class diagrams, state diagrams, entity-relationship diagrams, and XY charts (bar, line, or combined). A `%%` comment line may appear before the diagram keyword.

The AI AssistView renders the block with the Mermaid library. The library is loaded when the first diagram is shown, and it runs in Mermaid's strict security level.

The following table lists the diagram types, with the source keyword that starts each one.

| Diagram type | Source keyword |
|---|---|
| Flowchart | `flowchart` or `graph` |
| Sequence diagram | `sequenceDiagram` |
| Class diagram | `classDiagram` |
| State diagram | `stateDiagram-v2` |
| Entity-relationship diagram | `erDiagram` |
| XY chart | `xychart-beta` |
| Gantt chart | `gantt` |
| Pie chart | `pie` |
| User journey | `journey` |
| Mind map | `mindmap` |
| Timeline | `timeline` |
| Git graph | `gitGraph` |
| Quadrant chart | `quadrantChart` |
| Sankey diagram | `sankey-beta` |
| Block diagram | `block-beta` |

Other diagram types fall back to the raw-source view.

This example returns a flowchart in a `mermaid` code block, which renders as a diagram card.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/mermaid-diagrams/flowchart/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/mermaid-diagrams/flowchart/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/mermaid-diagrams/flowchart" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/mermaid-diagrams/flowchart/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/mermaid-diagrams/flowchart/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/mermaid-diagrams/flowchart" %}
{% endif %}

## Diagram cards

A Mermaid block in a response renders as a diagram card. The card has the following actions:

| Action | Description |
|---|---|
| Diagram | Shows the rendered diagram. |
| Code | Shows the Mermaid source. |
| Copy | Copies the Mermaid source. |
| Open in canvas | Opens the diagram in the canvas. |

When the model writes Mermaid that the library cannot parse, the AI AssistView repairs the source and renders it again.

## Loading Mermaid

The [libraryLoaders](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#libraryloaders) property controls how Mermaid is loaded. By default, the library is loaded with AMD `require`, or taken from the global `mermaid` object when it is already on the page. Set the `mermaid` loader to supply the library yourself. If the library fails to load, the AI AssistView reports a `renderError` through the [assistEvent](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#assistevent) event with the library name.

## Related topics

- [Math Equations](math-equations.md) describes LaTeX rendering with the same loader setting.
- [Generative UI](generative-ui.md) describes other content that a response can show.
- [Appearance](appearance.md) describes how responses are displayed.
