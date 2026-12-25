---
layout: post
title: Supported controls in JavaScript WebMCP | Syncfusion
description: The 30 Syncfusion JavaScript (ES5) controls that support WebMCP, with their tool counts and the module to inject for each.
platform: ej2-javascript
control: WebMCP
publishingplatform: javascript
documentation: ug
domainurl: ##DomainURL##
---

# Supported controls in JavaScript WebMCP

WebMCP supports 30 Syncfusion® JavaScript (ES5) controls. Each control provides its own tools. A tool is one action an AI assistant can take, such as sorting a Data Grid or adding a Scheduler event.

The following table lists each control with its number of tools. The columns mean:

* **Tools:** the total number of tools the control provides.
* **Tools that require approval:** tools that run only after the user approves. See [Approvals](./approvals).
* **Tools disabled by default:** tools that are not exposed until you list them in `enabledTools`. See [Turn tools on or off](./turn-tools-on-or-off).

| Control | Tools | Tools that require approval | Tools disabled by default |
|---|---|---|---|
| [Data Grid](./controls/data-grid) | 53 | 11 | 6 |
| [Tree Grid](./controls/tree-grid) | 35 | 8 | 1 |
| [Gantt Chart](./controls/gantt-chart) | 38 | 17 | 3 |
| [Scheduler](./controls/scheduler) | 5 | 3 | 0 |
| [Kanban](./controls/kanban) | 12 | 5 | 6 |
| [Pivot Table](./controls/pivot-table) | 23 | 4 | 1 |
| [Spreadsheet](./controls/spreadsheet) | 28 | 20 | 0 |
| [Query Builder](./controls/query-builder) | 20 | 8 | 0 |
| [File Manager](./controls/file-manager) | 20 | 5 | 7 |
| [ListView](./controls/list-view) | 18 | 0 | 1 |
| [Form Builder](./controls/form-builder) | 14 | 5 | 1 |
| [Form Renderer](./controls/form-renderer) | 13 | 4 | 0 |
| [DOCX Editor](./controls/docx-editor) | 27 | 11 | 4 |
| [PDF Viewer](./controls/pdf-viewer) | 25 | 7 | 0 |
| [Rich Text Editor](./controls/rich-text-editor) | 19 | 14 | 2 |
| [Block Editor](./controls/block-editor) | 13 | 8 | 1 |
| [Image Editor](./controls/image-editor) | 24 | 20 | 0 |
| [Chart](./controls/chart) | 32 | 9 | 2 |
| [Accumulation Chart](./controls/accumulation-chart) | 13 | 3 | 0 |
| [Stock Chart](./controls/stock-chart) | 11 | 2 | 0 |
| [Range Selector](./controls/range-selector) | 10 | 3 | 0 |
| [Sankey Chart](./controls/sankey-chart) | 9 | 6 | 0 |
| [Maps](./controls/maps) | 16 | 8 | 0 |
| [Diagram](./controls/diagram) | 24 | 21 | 5 |
| [Ribbon](./controls/ribbon) | 21 | 7 | 0 |
| [Dialog](./controls/dialog) | 5 | 1 | 0 |
| [Switch](./controls/switch) | 5 | 3 | 2 |
| [DropDownButton](./controls/drop-down-button) | 5 | 0 | 1 |
| [AutoComplete](./controls/auto-complete) | 13 | 7 | 4 |
| [NumericTextBox](./controls/numerictextbox) | 8 | 7 | 1 |

## Tool categories

Every tool belongs to one of four kinds.

* **Read:** returns data or settings, and never changes anything. For example, `getCurrentViewRecords`.
* **Change the view:** changes what the user sees, not the data. For example, `sortByColumn`.
* **Change data:** changes the control's data. For example, `setCellValue`. Most of these ask the user.
* **Export:** sends data out of the page, such as a file or the clipboard. For example, `exportGrid`. These always ask the user.

## Tools that are disabled by default

Some tools are off until you turn them on, because most apps do not need them or they act on the whole control, such as `clearDiagram` or `enforceProtection`. Each control page lists them. To turn one on, list it in `enabledTools` together with the other tools you want. See [Turn tools on or off](./turn-tools-on-or-off).

## Tools that return records

Tools that return whole data records, such as `getCurrentViewRecords`, are exposed to browser AI assistants only when you set `allowRawDataRead: true`. Your own MCP server always get them, with protected fields masked. See [Protect data fields](./protect-data-fields).

## Modules

Each control type has its own WebMCP module. Inject the module of each control type you use, once, before `register`.

| Control | Module |
|---|---|
| Data Grid | `ej.webmcp.GridWebMcp` |
| Tree Grid | `ej.webmcp.TreeGridWebMcp` |
| Gantt Chart | `ej.webmcp.GanttWebMcp` |
| Scheduler | `ej.webmcp.ScheduleWebMcp` |
| Kanban | `ej.webmcp.KanbanWebMcp` |
| Pivot Table | `ej.webmcp.PivotViewWebMcp` |
| Spreadsheet | `ej.webmcp.SpreadsheetWebMcp` |
| Query Builder | `ej.webmcp.QueryBuilderWebMcp` |
| File Manager | `ej.webmcp.FileManagerWebMcp` |
| ListView | `ej.webmcp.ListViewWebMcp` |
| Form Builder | `ej.webmcp.FormBuilderWebMcp` |
| Form Renderer | `ej.webmcp.FormRendererWebMcp` |
| DOCX Editor | `ej.webmcp.DocumentEditorWebMcp` |
| PDF Viewer | `ej.webmcp.PdfViewerWebMcp` |
| Rich Text Editor | `ej.webmcp.RichTextEditorWebMcp` |
| Block Editor | `ej.webmcp.BlockEditorWebMcp` |
| Image Editor | `ej.webmcp.ImageEditorWebMcp` |
| Chart | `ej.webmcp.ChartWebMcp` |
| Accumulation Chart | `ej.webmcp.AccumulationChartWebMcp` |
| Stock Chart | `ej.webmcp.StockChartWebMcp` |
| Range Selector | `ej.webmcp.RangeNavigatorWebMcp` |
| Sankey Chart | `ej.webmcp.SankeyWebMcp` |
| Maps | `ej.webmcp.MapsWebMcp` |
| Diagram | `ej.webmcp.DiagramWebMcp` |
| Ribbon | `ej.webmcp.RibbonWebMcp` |
| Dialog | `ej.webmcp.DialogWebMcp` |
| Switch | `ej.webmcp.SwitchWebMcp` |
| DropDownButton | `ej.webmcp.DropDownButtonWebMcp` |
| AutoComplete | `ej.webmcp.AutoCompleteWebMcp` |
| NumericTextBox | `ej.webmcp.NumericTextBoxWebMcp` |

## See also

* [Prompt examples](./prompt-examples)
* [Roles and permissions](./roles-and-permissions)
