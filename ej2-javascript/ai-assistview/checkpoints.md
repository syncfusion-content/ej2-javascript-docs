---
layout: post
title: Checkpoints in ##Platform_Name## AI AssistView | Syncfusion®
description: Show restore points in Syncfusion® ##Platform_Name## AI AssistView and restore conversation state with showCheckpoints and restoreCheckpoint.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Checkpoints in ##Platform_Name## AI AssistView

A checkpoint is a restore point saved during a conversation, for example before the assistant edits a document. Checkpoints let users undo a change: when they choose Restore, the state recorded at that point is brought back.

## Showing checkpoints

The [showCheckpoints](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#showcheckpoints) property shows checkpoints in responses, with a Restore action. It is `false` by default.

This example records a checkpoint before the README is edited, so the user can choose Restore to put the previous text back.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/ts/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/checkpoints/restore-edit" %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/js/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/checkpoints/restore-edit" %}
{% endif %}

## Restoring a checkpoint

Users restore a checkpoint with the Restore action in a response. Code can do the same with the [restoreCheckpoint](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#restorecheckpoint) method, which takes the checkpoint id and returns a promise that resolves to `true` when the checkpoint is restored.

## Reviewing proposed changes

Before a checkpoint is restored, the [checkpointRestore](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#checkpointrestore) event fires. Undo your own changes in this event, or in the provider's `restoreCheckpoint`. Set `cancel` to keep the current state.

When the user accepts or rejects a proposed change, the [diffDecision](https://ej2.syncfusion.com/javascript/documentation/api/ai-assistview#diffdecision) event fires with the `messageId`, the `diffId`, the `accepted` flag and the path of the file.

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the plans whose steps can change files.
- [Methods](methods.md) lists the other public methods of the AI AssistView.
- [Events](events.md) lists the other events of the AI AssistView.
