---
layout: post
title: Getting Started with Syncfusion A2UI for TypeScript | Syncfusion
description: Step-by-step guide to install the @syncfusion/ej2-typescript-a2ui package and render your first A2UI v0.9 surface as a Syncfusion EJ2 TypeScript component.
control: Getting Started
platform: ej2-typescript
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Syncfusion TypeScript A2UI

This section walks through creating a TypeScript app that renders a Syncfusion EJ2 TypeScript component from a list of [A2UI v0.9](https://a2ui.org/specification/v0.9-a2ui/) messages using the [Syncfusion A2UI for TypeScript package](https://www.npmjs.com/package/@syncfusion/ej2-typescript-a2ui). The example below uses a **DataGrid** for illustration, but the same pattern — define an A2UI v0.9 message list, feed it to a `MessageProcessor` configured with `provider.catalog`, and render the result with `provider.renderSurface(surface, container)` — works for every component in the catalog (**Chart**, **Scheduler**, **Calendar**, **RichTextEditor**, **Diagram**, **Spreadsheet**, and more).

## Prerequisites

The following tools and runtime are required to build and run a Syncfusion A2UI TypeScript application.

| Tool | Version |
|------|---------|
| Node.js | 22 or higher, Recommended: Latest Version |
| TypeScript | 5.0 or higher |

## Set up a development environment

To set up a TypeScript application quickly, use [Vite](https://vite.dev/) with the TypeScript template:

```bash
npx create-vite@latest my-app --template vanilla-ts
cd my-app
npm install
npm run dev
```

Verify the dev server starts (the terminal prints a `http://localhost:5173/` URL), then stop it and proceed to the next step.

## Install the Syncfusion A2UI TypeScript package

The [Syncfusion A2UI for TypeScript](https://www.npmjs.com/package/@syncfusion/ej2-typescript-a2ui) package is published to the npm registry. It bundles the A2UI v0.9 runtime (`@a2ui/web_core`), `@syncfusion/ej2-typescript-a2ui-core`, all Syncfusion EJ2 TypeScript adapters, and `Zod` as dependencies, so a single install line is enough:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-typescript-a2ui

{% endhighlight %}
{% endtabs %}

### Install a Syncfusion theme package

Themes for Syncfusion TypeScript components can be applied using CSS or SASS files from the npm theme packages, CDN, CRG, or Theme Studio.

This guide uses the **Tailwind 3** theme as an example. In this package, each component includes an `index.css` file that automatically loads all the required dependency styles. To install the Tailwind 3 theme package, use the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-tailwind3-theme

{% endhighlight %}
{% endtabs %}

N> Replace `@syncfusion/ej2-tailwind3-theme` with the theme package that matches your design system.

### Import the component styles

Import the required styles for each component family the agent will render in `src/style.css`. The example below imports the stylesheet for the **DataGrid** used in the getting-started code sample; add an `@import` line for every additional component family the agent may use (chips, buttons, schedule, chart, etc.):

{% tabs %}
{% highlight css tabtitle="src/style.css" %}

@import "@syncfusion/ej2-tailwind3-theme/styles/grid/index.css";

{% endhighlight %}
{% endtabs %}

## Render your first Syncfusion A2UI surface

Update `index.html` to include an `app` element, and replace `src/main.ts` with the TypeScript code below. It wires up `SyncfusionA2UIProvider` and `MessageProcessor`, subscribes to `onSurfaceCreated`, and processes three A2UI v0.9 messages that together render a DataGrid with two employee rows. The grid renders as soon as the page loads.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Syncfusion A2UI TypeScript</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
{% endhighlight %}
{% highlight ts tabtitle="src/main.ts" %}
import './style.css';
import { MessageProcessor } from '@a2ui/web_core/v0_9';
import { SyncfusionA2UIProvider } from '@syncfusion/ej2-typescript-a2ui';

// Basic A2UI message list: one surface with a Column that holds a DataGrid.
const BASIC_MESSAGES = [
  {
    version: 'v0.9',
    createSurface: { surfaceId: 'surface-1', catalogId: 'syncfusion-a2ui-catalog' },
  },
  {
    version: 'v0.9',
    updateComponents: {
      surfaceId: 'surface-1',
      components: [
        { id: 'root', component: 'Column', children: ['grid1'] },
        {
          id: 'grid1',
          component: 'SyncfusionDataGrid',
          width: '100%',
          height: '320px',
          dataSource: { path: '/rows' },
          allowPaging: true,
          pageSettings: { pageSize: 5 },
          allowSorting: true,
          columns: [
            { field: 'id',         headerText: 'Employee ID', width: 140 },
            { field: 'name',       headerText: 'Name',        width: 180 },
            { field: 'department', headerText: 'Department',  width: 160 },
          ],
        },
      ],
    },
  },
  {
    version: 'v0.9',
    updateDataModel: {
      surfaceId: 'surface-1',
      path: '/rows',
      value: [
        { id: 'EMP001', name: 'Emma Johnson', department: 'Engineering' },
        { id: 'EMP002', name: 'James Wilson', department: 'Sales' },
      ],
    },
  },
];

const app = document.getElementById('app')!;
app.innerHTML = '<div id="surface-container" style="padding: 16px;"></div>';
const container = document.getElementById('surface-container')!;

const provider = new SyncfusionA2UIProvider({
  onError: (err) => console.error('[A2UI]', err),
});
const processor = new MessageProcessor<any>([provider.catalog]);

// onSurfaceCreated fires before the surface has components, so render after
// processMessages() has populated it.
let surface: any = null;
const sub = processor.onSurfaceCreated((created) => {
  surface = created;
});

processor.processMessages(BASIC_MESSAGES as any);
if (surface) {
  provider.renderSurface(surface, container);
}

window.addEventListener('pagehide', () => {
  sub.unsubscribe();
  provider.dispose();
});
{% endhighlight %}
{% endtabs %}

What the snippet does, in order:

1. Imports `SyncfusionA2UIProvider` from `@syncfusion/ej2-typescript-a2ui`, plus `MessageProcessor` from `@a2ui/web_core/v0_9`.
2. Declares a static `BASIC_MESSAGES` array with three A2UI v0.9 messages: a `createSurface`, an `updateComponents` that adds a `Column` containing a `SyncfusionDataGrid`, and an `updateDataModel` that supplies the grid's rows.
3. Creates a surface container in the `app` element and instantiates `SyncfusionA2UIProvider`. The `onError` option logs render errors to the console.
4. Creates `MessageProcessor` with `[provider.catalog]` and subscribes to `onSurfaceCreated` to keep the new surface.
5. Processes `BASIC_MESSAGES`, then calls `provider.renderSurface(surface, container)`. On `pagehide`, it unsubscribes and calls `provider.dispose()`. Swap `SyncfusionDataGrid` for any other component in the catalog (`SyncfusionChart`, `SyncfusionScheduler`, `SyncfusionCalendar`, `SyncfusionTextBox`, …) and the same pipeline renders it.

## Run the application

Run the application using the following command:

```bash
npm run dev
```

Open the generated local URL (typically `http://localhost:5173/`) in the browser.

The application displays a Syncfusion EJ2 `DataGrid` with the two employee rows, paging, and sorting enabled, rendered entirely from the static A2UI v0.9 message list above.

![A2UI employee DataGrid rendered in the TypeScript application](../../appearance/images/a2ui-getting-started.png)

## Verify the application

Confirm the surface is wired up end-to-end:

1. The browser loads the dev URL without console errors.
2. The **DataGrid** appears with two rows and the **Employee ID**, **Name** and **Department** columns, plus sorting and paging.
3. Resize a column header, change a page, or sort a column. Each interaction should be smooth, with no warnings in the browser console.
4. Open the browser DevTools **Network** tab and reload the page — verify that no data requests leave the browser when the grid renders. This proves the `MessageProcessor` synthesized the surface entirely from the static `BASIC_MESSAGES` array in `src/main.ts`, with no external backend in the loop.

If any step fails, check the browser console for Zod-schema validation errors — most failures at this point are caused by a miscopied `BASIC_MESSAGES` array or a missing `provider.catalog` registration.

## Register the Syncfusion license key

Syncfusion<sup style="font-size:70%">&reg;</sup> EJ2 TypeScript components require a valid license key to be registered before they render without a trial-license watermark. The A2UI adapters call into the same EJ2 components under the hood, so a registered key is required even when the UI itself is generated by an agent.

For instructions on generating and registering a license key, see:

* [How to generate a Syncfusion TypeScript license key](../licensing/license-key-generation)
* [How to register a Syncfusion TypeScript license key](../licensing/license-key-registration)

## See also

* [Overview](./overview)
* [AI Integration](./ai-integration)
* [Supported Components](./supported-components)
* [A2UI v0.9 protocol](https://a2ui.org/specification/v0.9-a2ui/)
