---
layout: post
title: Overview of Syncfusion A2UI for TypeScript | Syncfusion
description: Learn how Syncfusion A2UI for TypeScript connects the A2UI v0.9 protocol with Syncfusion EJ2 TypeScript components to build agent-driven user interfaces.
control: A2UI Overview
platform: ej2-typescript
documentation: ug
domainurl: ##DomainURL##
---

# Syncfusion TypeScript A2UI Overview

The [Syncfusion A2UI for TypeScript package](https://www.npmjs.com/package/@syncfusion/ej2-typescript-a2ui) connects the [A2UI v0.9](https://a2ui.org/specification/v0.9-a2ui/) agent-to-UI protocol with Syncfusion's production-grade EJ2 TypeScript component library. It lets an AI agent stream a sequence of structured UI messages, instead of raw HTML or plain text, that the host application renders as fully interactive, data-bound Syncfusion components: **DataGrid**, **Chart**, **Scheduler**, and more.

In short, the package converts chat-based agent responses into working TypeScript user interfaces without requiring manual component wiring.

N> Syncfusion A2UI for TypeScript is currently in **preview (beta)** and is published on npm. The package is feature-complete for the listed components, but the API, catalog ID, and Zod schemas may evolve before the first stable release. The **A2UI v0.9 wire format** is stable; minor additive changes (new components, new properties) are expected.

## What problem does it solve?

Modern AI agents are expected to do more than return text. A user who asks *"Show me last quarter's sales by region"* expects an interactive chart, not a markdown table. A user who asks *"Schedule a meeting with the design team next Tuesday"* expects a calendar picker, not a confirmation string.

A2UI is an open protocol that uses a lightweight JSON-RPC-based message format. It lets agents describe user interfaces declaratively rather than as raw markup.

The protocol specifies four message types — `createSurface`, `updateComponents`, `updateDataModel`, and `deleteSurface` — and a tree of named components. The host app runs these messages through a `MessageProcessor` to build a `SurfaceModel` and render it.

The package provides the Syncfusion implementation of the rendering layer:

- Ships a catalog of [more than 100 Syncfusion EJ2 TypeScript adapters](./supported-components) that implement the A2UI component contract.
- Validates every message against a Zod schema at runtime, so malformed agent output is rejected with a clear error instead of failing silently.
- Binds the data and user actions between Syncfusion widgets and the A2UI `DataModel` automatically.
- Provides a `SyncfusionA2UIProvider` class and `<a2ui-surface-error-boundary>` custom element that render surfaces into a DOM container with built-in error handling.

## Core concepts

Before diving into the end-to-end workflow, here are the terms used throughout this documentation.

- **Agent**: Any AI application that consumes a user prompt and produces A2UI v0.9 messages (for example, a chat backend backed by a hosted LLM).
- `MessageProcessor`: A runtime component that receives A2UI messages, validates each one against the bundled Zod schemas, and incrementally assembles a `SurfaceModel`.
- `SurfaceModel`: An in-memory tree representation of every component, widget, and layout decision the agent has emitted for a given UI surface.
- **Catalog**: A registry that maps A2UI component names (for example, **DataGrid**, **Chart**) to concrete renderer implementations. Calling `createSyncfusionCatalog()` (or reading `provider.catalog`) returns a `Catalog` that extends `basicCatalog` with Syncfusion EJ2 adapters.
- **DataModel**: A reactive key-value store that backs A2UI bindings, where paths such as `${user.name}` resolve to values stored in the `DataModel` and update automatically when those values change.
- **SyncfusionA2UIProvider**: A TypeScript provider class that creates the Syncfusion catalog, mounts a `SurfaceModel` into a DOM container using `A2uiSurfaceHost` from `@syncfusion/ej2-typescript-a2ui-core`, and wires `<a2ui-surface-error-boundary>`.

## How it works

![A2UI message processing workflow](../../appearance/images/a2ui-flowchart.png)

*Figure: End-to-end A2UI message processing workflow.*

The diagram illustrates how A2UI messages flow from the agent through the host application and are rendered as Syncfusion EJ2 TypeScript components. This loop repeats as long as the surface is active.

1. The user sends a prompt to an A2UI-compatible agent (any framework, any LLM).
2. The agent emits a stream of A2UI v0.9 messages.
3. The host app passes them to a `MessageProcessor` configured with `provider.catalog` (or `createSyncfusionCatalog()`).
4. The processor validates each message against the bundled Zod schemas, builds a `SurfaceModel`, and emits it on `onSurfaceCreated`.
5. `provider.renderSurface(surface, container)` mounts an `A2uiSurfaceHost` into the target DOM element and renders every component with its Syncfusion custom element adapter.
6. The user interacts with the surface; the action handler forwards the action to the agent, which produces the next message stream. The cycle repeats.

## Who is it for?

The package is for teams that want to combine the power of a generative agent with the look, feel, accessibility, and feature depth of Syncfusion EJ2:

- **Application builders** adding a conversational, AI-driven layer to an existing Syncfusion-powered product.
- **Internal tooling teams** giving non-developers a natural-language way to explore operational data (grids, charts, schedulers, dashboards).
- **Customer support / CRM teams** that need the agent to show real, interactive forms and reports, not just text suggestions.
- **Anyone shipping Syncfusion TypeScript UIs** who wants the same components to be reachable from a chat surface, an MCP server, or an autonomous agent.

Because every adapter renders a real Syncfusion EJ2 TypeScript component, the generated surfaces inherit the accessibility capabilities provided by the underlying widgets, including ARIA roles, keyboard navigation, and high-contrast theme support.

## What you get in the package

- **A2UI primitives**: `Column`, `Row`, `Text`, `Image`, `Icon`, `Divider`, and other layout primitives from `@syncfusion/ej2-typescript-a2ui-core`, included in `provider.catalog` and `createSyncfusionCatalog()`.
- **SyncfusionA2UIProvider**: Bootstraps the catalog, renders a `SurfaceModel` into a DOM container via `renderSurface(surface, container)`, and wires `<a2ui-surface-error-boundary>` (`SyncfusionSurfaceErrorBoundary`) to turn render errors into an inline fallback message.
- **createSyncfusionCatalog()**: Returns a ready-to-use `Catalog` instance to pass directly to `MessageProcessor`.
- **TypeScript declarations and Zod schemas** for every component, so the host app and any agent SDK can share one source of truth for the wire format.

## When to use it

**Use [Syncfusion A2UI for TypeScript](https://www.npmjs.com/package/@syncfusion/ej2-typescript-a2ui) when:**

- You are building (or already have) a TypeScript web app that uses Syncfusion EJ2 components and want a chat or agent surface in front of it.
- You want the agent to emit *interactive* Syncfusion widgets (grids, charts, schedulers) that the user can manipulate, not just static screenshots or pre-rendered HTML.
- You want runtime validation of every agent message against a Zod schema.
- You need bidirectional data binding so the agent can react to what users do within the surface.

## Need help?

Two support channels are available while you integrate Syncfusion A2UI for TypeScript:

* [Syncfusion Direct-Trac support](https://www.syncfusion.com/support/directtrac/incidents)
* [Syncfusion community forum](https://www.syncfusion.com/forums/)

## See also

* [Getting Started](./getting-started)
* [AI Integration](./ai-integration)
* [Supported Components](./supported-components)
* [A2UI v0.9 protocol](https://a2ui.org/specification/v0.9-a2ui/)
* [A2UI Blogs](https://www.syncfusion.com/blogs/post/a2ui-ai-powered-application)
* [A2UI Feature Tour Pages](https://www.syncfusion.com/explore/a2ui/)
