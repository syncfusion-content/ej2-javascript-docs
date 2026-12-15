---
layout: post
title: Getting Started with ##Platform_Name## AI AssistView | Syncfusion®
description: Step-by-step setup for the Syncfusion® ##Platform_Name## AI AssistView in ES5, including CDN/local scripts, dependencies, and control initialization.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with ##Platform_Name## AI AssistView

This section explains the steps required to create a simple Essential<sup style="font-size:70%">&reg;</sup> JS 2 AI AssistView and demonstrates the basic usage of the AI AssistView control in a JavaScript application.

## Prerequisites

Before getting started, ensure the following requirements are met:

| Requirement | Notes |
|-------------|-------|
| Modern web browser | Chrome, Firefox, Edge, or Safari — latest version recommended |
| Code editor | Visual Studio Code is recommended |
| Local HTTP server | Required to serve the application. Opening HTML files directly via `file://` may block script loading in some browsers. VS Code Live Server extension is recommended |
| Syncfusion<sup style="font-size:70%">&reg;</sup> license key | Required from version 16.2.0.17 onwards. Refer to the [Registering a license key](#registering-a-license-key) section |

## Dependencies

The list of dependencies required to use the AI AssistView control in your application is given as follows:

```js
|-- @syncfusion/ej2-interactive-chat
    |-- @syncfusion/ej2-base
    |-- @syncfusion/ej2-navigations
    |-- @syncfusion/ej2-inputs
```

> For npm-based projects, install the packages using: `npm install @syncfusion/ej2-interactive-chat --save`

## Control Initialization

The JavaScript (ES5) AI AssistView control can be initialized by using either of the following ways.

* Using local script and style references in a HTML page.
* Using CDN link for script and style reference.

### Using local script and style references in a HTML page

**Step 1:** Create an app folder `quickstart` for getting started.

**Step 2:** You can get the global scripts and styles from the [Essential Studio<sup style="font-size:70%">&reg;</sup> JavaScript (Essential<sup style="font-size:70%">&reg;</sup> JS 2)](https://www.syncfusion.com/downloads/essential-js2) build installed location.

**Syntax:**
> Dependency Script: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\{DEPENDENCY_PACKAGE_NAME}\dist\global\{DEPENDENCY_PACKAGE_NAME}.min.js`
>
> Control Script: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\{PACKAGE_NAME}\dist\global\{PACKAGE_NAME}.min.js`
>
> Dependency Styles: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\{DEPENDENCY_PACKAGE_NAME}\styles\tailwind3.css`
>
> Control Styles: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\{PACKAGE_NAME}\styles\tailwind3.css`

**Example:**

> Dependency Script: `C:\Program Files (x86)\Syncfusion\Essential Studio\JavaScript - EJ2\16.3.0.17\Web (Essential JS 2)\JavaScript\ej2-base\dist\global\ej2-base.min.js`
>
> Control Script: `C:\Program Files (x86)\Syncfusion\Essential Studio\JavaScript - EJ2\16.3.0.17\Web (Essential JS 2)\JavaScript\ej2-interactive-chat\dist\global\ej2-interactive-chat.min.js`
>
> Dependency Styles: `C:\Program Files (x86)\Syncfusion\Essential Studio\JavaScript - EJ2\16.3.0.17\Web (Essential JS 2)\JavaScript\ej2-base\styles\tailwind3.css`
>
> Control Styles: `C:\Program Files (x86)\Syncfusion\Essential Studio\JavaScript - EJ2\16.3.0.17\Web (Essential JS 2)\JavaScript\ej2-interactive-chat\styles\tailwind3.css`

The below located script and style file contains all Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript (ES5) UI control resources in a single file.

> Scripts: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\ej2\dist\ej2.min.js`
>
> Styles: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\ej2\tailwind3.css`

The [`Custom Resource Generator (CRG)`](https://crg.syncfusion.com/) is an online web tool, which can be used to generate the custom script and styles for a set of specific controls. This web tool is useful to combine the required control scripts and styles in a single file.

**Step 3:** Create a folder `~/quickstart/resources` and copy/paste the global scripts and styles from the above installed location to `~/quickstart/resources/package` corresponding package location.

**Step 4:** Create a HTML page (index.html) in `~/quickstart/index.html` location and add the Essential<sup style="font-size:70%">&reg;</sup> JS 2 script and style references.

{% tabs %}
{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
  <html xmlns="http://www.w3.org/1999/xhtml">
       <head>
            <title>JavaScript (ES5)</title>
            <!-- JavaScript (ES5) AI AssistView's dependency style -->
            <link href="resources/base/bootstrap5.3.css" rel="stylesheet" type="text/css"/>
            <link href="resources/buttons/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/notifications/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/inputs/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/navigations/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <!-- JavaScript (ES5) AI AssistView control style -->
            <link href="resources/interactive-chat/bootstrap5.3.css" rel="stylesheet" type="text/css"/>

            <!-- JavaScript (ES5) AI AssistView's dependency global script -->
            <script src="resources/base/ej2-base.min.js" type="text/javascript"></script>
            <script src="resources/data/ej2-data.min.js" type="text/javascript"></script>
            <script src="resources/buttons/ej2-buttons.min.js" type="text/javascript"></script>
            <script src="resources/popups/ej2-popups.min.js" type="text/javascript"></script>
            <script src="resources/splitbuttons/ej2-splitbuttons.min.js" type="text/javascript"></script>
            <script src="resources/inputs/ej2-inputs.min.js" type="text/javascript"></script>
            <script src="resources/lists/ej2-lists.min.js" type="text/javascript"></script>
            <script src="resources/dropdowns/ej2-dropdowns.min.js" type="text/javascript"></script>
            <script src="resources/navigations/ej2-navigations.min.js" type="text/javascript"></script>
            <script src="resources/markdown-converter/ej2-markdown-converter.min.js" type="text/javascript"></script>
            <!-- JavaScript (ES5) AI AssistView control global script -->
            <script src="resources/interactive-chat/ej2-interactive-chat.min.js" type="text/javascript"></script>
       </head>
       <body>
       </body>
  </html>

{% endhighlight %}
{% endtabs %}

**Step 5:** Now, add the `AI AssistView` element and initiate the `JavaScript (ES5) AI AssistView` control in the `index.html` by using following code

{% tabs %}
{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
  <html xmlns="http://www.w3.org/1999/xhtml">
       <head>
          <title>JavaScript (ES5)</title>
          <!-- JavaScript (ES5) AI AssistView's dependency style -->
            <link href="resources/base/bootstrap5.3.css" rel="stylesheet" type="text/css"/>
            <link href="resources/buttons/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/notifications/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/inputs/bootstrap5.3.css" rel="stylesheet" type="text/css" />
            <link href="resources/navigations/bootstrap5.3.css" rel="stylesheet" type="text/css" />

          <!-- JavaScript (ES5) AI AssistView control style -->
          <link href="resources/interactive-chat/bootstrap5.3.css" rel="stylesheet" type="text/css"/>

          <!-- JavaScript (ES5) AI AssistView's dependency global script -->
            <script src="resources/base/ej2-base.min.js" type="text/javascript"></script>
            <script src="resources/data/ej2-data.min.js" type="text/javascript"></script>
            <script src="resources/buttons/ej2-buttons.min.js" type="text/javascript"></script>
            <script src="resources/popups/ej2-popups.min.js" type="text/javascript"></script>
            <script src="resources/splitbuttons/ej2-splitbuttons.min.js" type="text/javascript"></script>
            <script src="resources/inputs/ej2-inputs.min.js" type="text/javascript"></script>
            <script src="resources/lists/ej2-lists.min.js" type="text/javascript"></script>
            <script src="resources/dropdowns/ej2-dropdowns.min.js" type="text/javascript"></script>
            <script src="resources/navigations/ej2-navigations.min.js" type="text/javascript"></script>
            <script src="resources/markdown-converter/ej2-markdown-converter.min.js" type="text/javascript"></script>

          <!-- JavaScript (ES5) AI AssistView control global script -->
          <script src="resources/interactive-chat/ej2-interactive-chat.min.js" type="text/javascript"></script>
       </head>
       <body>
            <!-- Add the HTML <div> defaultAssist  -->
          <div class="aiassist-container" style="height: 350px; width: 650px;">
            <div id="defaultAssist"></div>
        </div>
          <script>
                // Initializes the AI Assist control
                var aiAssistView = new ej.interactivechat.AIAssistView({});

                    // Render initialized AI Assist.
                aiAssistView.appendTo('#defaultAssist');
          </script>
       </body>
  </html>

{% endhighlight %}
{% endtabs %}

**Step 6:** Now, run the `index.html` in web browser, it will render the **Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript (ES5) AI AssistView** control.

## Using CDN link for script and style reference

**Step 1:** Create an app folder `quickstart` for getting started.

**Step 2:** The JavaScript (ES5) control's global scripts and styles are already hosted in the below CDN link formats.

**Syntax:**
> Dependency Script: `https://cdn.syncfusion.com/ej2/{DEPENDENCY_PACKAGE_NAME}/dist/global/{PACKAGE_NAME}.min.js`
>
> Control Script: `https://cdn.syncfusion.com/ej2/{PACKAGE_NAME}/dist/global/{PACKAGE_NAME}.min.js`
>
> Dependency Styles: `https://cdn.syncfusion.com/ej2/{DEPENDENCY_PACKAGE_NAME}/styles/tailwind3.css`
>
> Control Styles: `https://cdn.syncfusion.com/ej2/{PACKAGE_NAME}/styles/tailwind3.css`

**Example:**
> Script: [`https://cdn.syncfusion.com/ej2/ej2-interactive-chat/dist/global/ej2-interactive-chat.min.js`](https://cdn.syncfusion.com/ej2/ej2-interactive-chat/dist/global/ej2-interactive-chat.min.js)
>
> Styles: [`https://cdn.syncfusion.com/ej2/ej2-interactive-chat/styles/tailwind3.css`](http://cdn.syncfusion.com/ej2/ej2-interactive-chat/styles/tailwind3.css)

**Step 3:** Create a HTML page (index.html) in `~/quickstart/index.html` location and add the CDN link references. Now, add the `AI AssistView` element and initiate the `JavaScript (ES5) AI AssistView` control in the index.html by using following code.

{% tabs %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/gettingstarted/index.html %}
{% endhighlight %}
{% endtabs %}

**Step 4:** Now, run the `index.html` in web browser, it will render the **Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript (ES5) AI AssistView** control.
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/gettingstarted" %}

## Registering a license key

Syncfusion<sup style="font-size:70%">&reg;</sup> Essential<sup style="font-size:70%">&reg;</sup> JS 2 controls require a valid license key from version 16.2.0.17 onwards. Without a license key, a license validation message will appear in the browser console.

**Step 1:** Obtain your license key from the [Syncfusion License Portal](https://www.syncfusion.com/account/downloads) or from the [licensing FAQ page](https://ej2.syncfusion.com/documentation/licensing/licensing-troubleshoot).

**Step 2:** Register the license key in your **index.js** file before initializing any Syncfusion<sup style="font-size:70%">&reg;</sup> control.

```javascript
// Register Syncfusion license key
ej.base.registerLicense('YOUR_LICENSE_KEY_HERE');
```

> Replace `'YOUR_LICENSE_KEY_HERE'` with the actual license key obtained from your Syncfusion account. For more information, refer to the [Syncfusion Licensing documentation](https://ej2.syncfusion.com/documentation/licensing/license-key-registration).

**Step 4:** Now, run the `index.html` in web browser, it will render the **Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript AI AssistView** control.

> **Note:** Starting from version 33.1x, when a user submits a prompt to the AI AssistView, the control automatically scrolls and focuses on the latest prompt and response. This behavior eliminates the need for users to manually scroll down to see the new response, ensuring they always view the most recent AI response without interruption. Prior to version 33.1x, the previous responses remained visible when new responses were added.

## Configure suggestions and responses

You can use the [promptSuggestions](../api/ai-assistview#promptsuggestions) property to add prompt suggestions and the [promptRequest](../api/ai-assistview#promptrequest) event to add responses when the prompt matches the specified prompts data otherwise, the default response will be displayed.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/ai-assistview/defaultprompts/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/defaultprompts/index.html %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/defaultprompts" %}

## Configure AI providers

The AI AssistView sends each prompt to an AI provider. Every provider ships in the `ej2-interactive-chat` script, so no extra script is needed. Create a provider instance and assign it to the [provider](../api/ai-assistview#provider) property of the `AIAssistView`.

Each server-side provider needs a route on your server. The provider posts the request to its `url` plus the service path. The route adds the API key, sends the request to the AI service and streams the answer back, so the key never reaches the browser. Chrome AI runs on the device, so it needs only the component. Check `ej.interactivechat.ChromeAIProvider.isSupported()` before you use it, because only supported browsers offer the built-in model.

Use `ej.interactivechat.OpenAIProvider` for OpenAI, `ej.interactivechat.OpenAICompatibleProvider` for the Chat Completions services, and `ej.interactivechat.AnthropicProvider`, `ej.interactivechat.GeminiProvider`, `ej.interactivechat.CohereProvider` or `ej.interactivechat.BedrockProvider` for the other services. Set `url` to the route that matches the tab you choose.

Choose the provider:

{% tabs %}
{% highlight js tabtitle="OpenAI" %}
// npm install express
// Node.js 18 or later is required for the global fetch and Readable.fromWeb.
var express = require('express');
var Readable = require('stream').Readable;

var app = express();

// Provider url: '/ai/openai/responses'
app.post('/ai/openai/responses', express.text({ type: '*/*', limit: '40mb' }), function (req, res) {
    fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.OPENAI_API_KEY },
        body: req.body
    }).then(function (upstream) {
        res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
        Readable.fromWeb(upstream.body).pipe(res);
    });
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="OpenAI-compatible" %}
// npm install express
// Node.js 18 or later is required for the global fetch and Readable.fromWeb.
// Groq is shown. For Azure OpenAI, Fireworks, Mistral, DeepSeek, xAI or OpenRouter,
// change the service URL and the key.
var express = require('express');
var Readable = require('stream').Readable;

var app = express();

// Provider url: '/ai/groq'; the provider adds '/chat/completions'.
app.post('/ai/groq/chat/completions', express.text({ type: '*/*', limit: '40mb' }), function (req, res) {
    fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.GROQ_API_KEY },
        body: req.body
    }).then(function (upstream) {
        res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
        Readable.fromWeb(upstream.body).pipe(res);
    });
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Anthropic" %}
// npm install express
// Node.js 18 or later is required for the global fetch and Readable.fromWeb.
var express = require('express');
var Readable = require('stream').Readable;

var app = express();

// Provider url: '/ai/anthropic'; the provider adds '/messages'.
app.post('/ai/anthropic/messages', express.text({ type: '*/*', limit: '40mb' }), function (req, res) {
    fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01'
        },
        body: req.body
    }).then(function (upstream) {
        res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
        Readable.fromWeb(upstream.body).pipe(res);
    });
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Gemini" %}
// npm install express
// Node.js 18 or later is required for the global fetch and Readable.fromWeb.
var express = require('express');
var Readable = require('stream').Readable;

var app = express();

// Provider url: '/ai/gemini'; the provider posts to '/ai/gemini/<model>:streamGenerateContent?alt=sse'.
app.post('/ai/gemini/:model', express.text({ type: '*/*', limit: '40mb' }), function (req, res) {
    var model = req.params.model;
    if (!/^[\w.-]+:streamGenerateContent$/.test(model)) {
        res.status(404).send('Unknown route');
        return;
    }
    fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + '?alt=sse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
        body: req.body
    }).then(function (upstream) {
        res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
        Readable.fromWeb(upstream.body).pipe(res);
    });
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Cohere" %}
// npm install express
// Node.js 18 or later is required for the global fetch and Readable.fromWeb.
var express = require('express');
var Readable = require('stream').Readable;

var app = express();

// Provider url: '/ai/cohere'; the provider adds '/chat'.
app.post('/ai/cohere/chat', express.text({ type: '*/*', limit: '40mb' }), function (req, res) {
    fetch('https://api.cohere.com/v2/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.COHERE_API_KEY },
        body: req.body
    }).then(function (upstream) {
        res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
        Readable.fromWeb(upstream.body).pipe(res);
    });
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Amazon Bedrock" %}
// npm install express @aws-sdk/client-bedrock-runtime
// Provider url: '/ai/bedrock'; the provider adds '/<modelId>/converse-stream'.
var express = require('express');
var sdk = require('@aws-sdk/client-bedrock-runtime');

var app = express();
var client = new sdk.BedrockRuntimeClient({ region: process.env.AWS_REGION });

app.post('/ai/bedrock/:modelId/converse-stream', express.json({ limit: '40mb' }), function (req, res) {
    client.send(new sdk.ConverseStreamCommand(Object.assign({}, req.body, { modelId: req.params.modelId }))).then(function (response) {
        // The provider reads server-sent events: one event per Bedrock stream event.
        res.setHeader('Content-Type', 'text/event-stream');
        var events = response.stream[Symbol.asyncIterator]();
        function next() {
            return events.next().then(function (item) {
                if (item.done) {
                    res.end();
                    return;
                }
                var entry = Object.entries(item.value)[0];
                res.write('event: ' + entry[0] + '\ndata: ' + JSON.stringify(entry[1]) + '\n\n');
                return next();
            });
        }
        return next();
    });
});

app.listen(3000);
{% endhighlight %}
{% endtabs %}

> **Note:** The request body and the tools come from the browser, so treat them as untrusted input. Authenticate the route, and limit the size and rate of requests, before you deploy.

Pass the provider class and the `url` that match each route:

| Provider class | Route on your server | `url` to pass |
|---|---|---|
| `OpenAIProvider` | `/ai/openai/responses` | `/ai/openai/responses`, called directly |
| `OpenAICompatibleProvider` | `/ai/groq/chat/completions` | `/ai/groq`, with `/chat/completions` appended |
| `AnthropicProvider` | `/ai/anthropic/messages` | `/ai/anthropic`, with `/messages` appended |
| `GeminiProvider` | `/ai/gemini/:model` | `/ai/gemini`, with `/<model>:streamGenerateContent` appended |
| `CohereProvider` | `/ai/cohere/chat` | `/ai/cohere`, with `/chat` appended |
| `BedrockProvider` | `/ai/bedrock/:modelId/converse-stream` | `/ai/bedrock`, with `/<model>/converse-stream` appended |

**Define environment variables**

Add the credentials of your provider to a `.env` file on the server, or set them in the server environment. The routes above read these names. Replace the placeholder values with your own keys, and do not commit the file to source control.

{% tabs %}
{% highlight bash tabtitle="OpenAI" %}
OPENAI_API_KEY="your-openai-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Groq" %}
GROQ_API_KEY="your-groq-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Anthropic" %}
ANTHROPIC_API_KEY="your-anthropic-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Gemini" %}
GEMINI_API_KEY="your-gemini-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Cohere" %}
COHERE_API_KEY="your-cohere-api-key"
{% endhighlight %}
{% highlight bash tabtitle="AWS" %}
AWS_ACCESS_KEY_ID="your-aws-access-key-id"
AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
AWS_REGION="us-east-1"
{% endhighlight %}
{% highlight bash tabtitle="Chrome AI" %}
# No environment variables. Chrome AI runs in the browser and needs no API key.
{% endhighlight %}
{% endtabs %}

**Component examples**

Create the provider with the `url` of its server route, and assign it to the `provider` property of `AIAssistView`. Each example below is the complete script for that provider.

{% tabs %}
{% highlight js tabtitle="OpenAI" %}
var provider = new ej.interactivechat.OpenAIProvider({
    url: '/ai/openai/responses',
    defaultModel: 'gpt-5-mini'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Groq" %}
// Groq uses the OpenAI-compatible Chat Completions API. The provider appends /chat/completions to the url.
var provider = new ej.interactivechat.OpenAICompatibleProvider({
    url: '/ai/groq',
    defaultModel: 'llama-3.3-70b-versatile'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Anthropic" %}
var provider = new ej.interactivechat.AnthropicProvider({
    url: '/ai/anthropic',
    defaultModel: 'claude-sonnet-4-5'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Gemini" %}
var provider = new ej.interactivechat.GeminiProvider({
    url: '/ai/gemini',
    defaultModel: 'gemini-2.5-flash'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Cohere" %}
var provider = new ej.interactivechat.CohereProvider({
    url: '/ai/cohere',
    defaultModel: 'command-a-03-2025'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Amazon Bedrock" %}
var provider = new ej.interactivechat.BedrockProvider({
    url: '/ai/bedrock',
    defaultModel: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0'
});

var aiAssistView = new ej.interactivechat.AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight js tabtitle="Chrome AI" %}
// Chrome AI needs no server route and no API key. Check support before you render the component.
if (ej.interactivechat.ChromeAIProvider.isSupported()) {
    var provider = new ej.interactivechat.ChromeAIProvider();
    var aiAssistView = new ej.interactivechat.AIAssistView({
        provider: provider,
        height: '450px'
    });
    aiAssistView.appendTo('#placeholder');
} else {
    ej.base.select('#placeholder').textContent = 'Chrome built-in AI is not available in this browser.';
}
{% endhighlight %}
{% endtabs %}

## Troubleshooting

**AI AssistView renders blank / does not load**
- Verify that the container element exists and has a valid ID.
- Open the browser developer console (F12) and check for JavaScript errors.
- Ensure all CDN script tags are loading successfully (check the Network tab for 4xx/5xx errors).

**License validation warning in the console**
- Register your license key before instantiating any Syncfusion<sup style="font-size:70%">&reg;</sup> control.

**Scripts blocked when opening via `file://`**
- Serve the application through a local HTTP server. Refer to the [Run the application](#run-the-application) section.

**CDN resources fail to load**
- Check your internet connection.
- Confirm the version number in the CDN URLs matches a valid published release. See the [Syncfusion CDN page](https://cdn.syncfusion.com/ej2/) for available versions.
