---
layout: post
title: API reference in JavaScript WebMCP | Syncfusion
description: The methods and options of the Syncfusion WebMCP package for JavaScript (ES5) controls, with links to the page that explains each one.
platform: ej2-javascript
control: WebMCP
publishingplatform: javascript
documentation: ug
domainurl: ##DomainURL##
---

# API reference in JavaScript WebMCP

This page lists the methods and options of the WebMCP package. Each option links to the page that explains it with an example.

### Methods

| Method | What it does |
|---|---|
| `ej.webmcp.WebMcp.Inject(...modules)` | Loads the tools of each control type. Call it once per type, before `register`. |
| `ej.webmcp.WebMcp.configure(options)` | Sets page-wide options and defaults for every control. |
| `ej.webmcp.WebMcp.register(control, options)` | Connects one control. Returns a handle with `dispose()`, or `undefined` when no module fits the control. |
| `ej.webmcp.WebMcp.setContext(context)` | Updates the signed-in user for the whole page. |
| `ej.webmcp.WebMcp.disable()`, `ej.webmcp.WebMcp.enable()` | Pauses and resumes every AI assistant on the page. |
| `ej.webmcp.WebMcp.isReady(control)` | Returns whether the control is ready to register. |

### Options of register

| Option | What it does | Read more |
|---|---|---|
| `name` | Required. The control's name for AI assistants, unique on the page. | [Getting started](./getting-started) |
| `transports` | Where the tools are exposed. | [Where agents connect](./where-agents-connect) |
| `context` | Returns the signed-in user. | [Signed-in user](./signed-in-user) |
| `rolePermissions`, `permissions`, `deniedPermissions`, `extraPermissions` | Which permissions each user has. | [Roles and permissions](./roles-and-permissions) |
| `authorize`, `onToolCall`, `callbackTimeoutMs` | Your own checks before a tool runs. | [Roles and permissions](./roles-and-permissions) |
| `publicTools`, `allowPublicMutations` | Tools that may run without a signed-in user. | [Roles and permissions](./roles-and-permissions) |
| `onApprove`, `requireApproval`, `approvalTtlMs`, `bulkApprovalThreshold`, `requireApprovalWhenUnfocused` | When and how the user approves. | [Approvals](./approvals) |
| `fields`, `allowRawDataRead`, `revealPii`, `detectPii` | What data the AI assistant sees. | [Protect data fields](./protect-data-fields) |
| `enabledTools`, `disabledTools`, `readOnly` | Which tools are exposed. | [Turn tools on or off](./turn-tools-on-or-off) |

### Options of configure only

| Option | What it does |
|---|---|
| `mcpHost` | Your MCP server host, for the `mcp` transport. |
| `onTransportUnavailable` | Called when a transport cannot expose tools. |
| `onAudit` | Receives an event for every tool call. |
| `limits` | Page-wide limits on tool calls. |
| `detection`, `detectionOptions`, `onSecurityAlert` | Optional detection of suspicious requests. |
| `sessionIdleMs`, `sessionMaxMs` | How long a page session can stay idle, and how long it can last. |
| `exposedTo`, `verifyExposedTo` | Expose tools to other sites, and check the browser can enforce it. |
| `discovery` | Lets the browser find tools only when needed. Needs `ej.webmcp.WebMcp.Inject(ej.webmcp.DiscoveryWebMcp)`. |
| `bulkJobs` | Turns on Data Grid bulk changes by condition. Needs `ej.webmcp.WebMcp.Inject(ej.webmcp.BulkJobsWebMcp)`. |

Set `discovery` and `bulkJobs` before the first `register`.

## See also

* [Getting started](./getting-started)
* [Page settings and logging](./page-settings-and-logging)
