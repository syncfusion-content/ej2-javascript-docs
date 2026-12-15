---
layout: post
title: Getting started with ##Platform_Name## AI AssistView | Syncfusion®
description:  Checkout and learn about Getting started with ##Platform_Name## AI AssistView control of Syncfusion Essential JS 2 and more details.
platform: ej2-javascript
control: AI AssistView
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Getting started with ##Platform_Name## AI AssistView

This section explains how to create a simple AI AssistView control and configure its available functionalities in TypeScript, using Essential<sup style="font-size:70%">&reg;</sup> JS 2 [quickstart](https://github.com/SyncfusionExamples/ej2-quickstart-webpack-) seed repository.

> This application is integrated with the `webpack.config.js` configuration and uses the latest version of the [webpack-cli](https://webpack.js.org/api/cli#commands). It requires Node.js `v14.15.0` or higher. For more information about webpack and its features, refer to the [webpack documentation](https://webpack.js.org/guides/getting-started).

## Prerequisites

Before getting started, ensure the following tools are installed on your machine:

| Tool | Version / Notes |
|------|----------------|
| Node.js | v14.15.0 or higher |
| npm | Bundled with Node.js |
| Git | Required to clone the quickstart repository |
| Visual Studio Code | Recommended code editor |

You can verify your Node.js and npm versions by running:

```bash
node -v
npm -v
```

## Registering the license key

Syncfusion<sup style="font-size:70%">&reg;</sup> Essential<sup style="font-size:70%">&reg;</sup> JS 2 controls require a valid license key from version **16.2.0.41** onwards. Using the controls without a license key will display a **license validation message** in the browser console.

**Steps to register the license key:**

1. Sign in to the [Syncfusion License Portal](https://www.syncfusion.com/account/downloads) and copy your license key.
2. Register the key in your `src/app/app.ts` file, before instantiating any Syncfusion control:

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY_HERE');
```

> For more details on obtaining and registering a license key, refer to the [License Key Generation](https://ej2.syncfusion.com/documentation/licensing/license-key-generation) and [License Key Registration](https://ej2.syncfusion.com/documentation/licensing/license-key-registration) documentation.

## Setup for local development

Clone the Essential<sup style="font-size:70%">&reg;</sup> JS 2 quickstart application project from [GitHub](https://github.com/SyncfusionExamples/ej2-quickstart-webpack) using the following command line scripts.

```bash
git clone https://github.com/SyncfusionExamples/ej2-quickstart-webpack
cd ej2-quickstart-webpack
```

## Adding Syncfusion<sup style="font-size:70%">&reg;</sup> TypeScript AI AssistView package

Syncfusion<sup style="font-size:70%">&reg;</sup> TypeScript (Essential<sup style="font-size:70%">&reg;</sup> JS 2) packages are available on the [npmjs.com](https://www.npmjs.com/~syncfusionorg) public registry. You can install all Syncfusion<sup style="font-size:70%">&reg;</sup> TypeScript (Essential<sup style="font-size:70%">&reg;</sup> JS 2) controls in a single [@syncfusion/ej2](https://www.npmjs.com/package/@syncfusion/ej2) package or individual packages for each control.

Use the following command to install the `@syncfusion/ej2-interactive-chat` package:

```
npm install @syncfusion/ej2-interactive-chat --save
```

Then, install the remaining dependent npm packages using the following command:

```
npm install
```

## Adding CSS reference

Themes for Syncfusion<sup style="font-size:70%">&reg;</sup> AI AssistView controls can be applied using CSS files provided through the [npm theme package](https://www.npmjs.com/package/@syncfusion/ej2-fluent2-theme). Install the Fluent 2 theme package using the following command:

```
npm install @syncfusion/ej2-fluent2-theme --save
```

Then add the following CSS reference to the `src/styles/styles.css` file:

```css
@import "../../node_modules/@syncfusion/ej2-fluent2-theme/styles/ai-assistview/index.css";
```

## Adding AI AssistView control

Add the AI AssistView control in **src/app/app.ts** file using the following code.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
{% include code-snippet/ai-assistview/gettingstarted/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/gettingstarted/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/gettingstarted" %}

## Run the application

The `npm start` command compiles the TypeScript source files and starts the webpack development server. Run the following command:

```bash
npm start
```

Open `http://localhost:8080` (or the port shown in the terminal) in a browser. You should see an AI AssistView rendered with the default layout.

> **Note:** Starting from version 33.1x, when a user submits a prompt to the AI AssistView, the control automatically scrolls and focuses on the latest prompt and response. This behavior eliminates the need for users to manually scroll down to see the new response, ensuring they always view the most recent AI response without interruption. Prior to version 33.1x, the previous responses remained visible when new responses were added.

## Configure suggestions and responses

You can use the [promptSuggestions](../api/ai-assistview#promptsuggestions) property to add prompt suggestions and the [promptRequest](../api/ai-assistview#promptrequest) event to add responses when the prompt matches the specified prompts data otherwise, the default response will be displayed.

{% tabs %}
{% highlight js tabtitle="app.ts" %}
{% include code-snippet/ai-assistview/defaultprompts/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/ai-assistview/defaultprompts/index.html %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/defaultprompts" %}

## Configure AI providers

The AI AssistView sends each prompt to an AI provider. Every provider ships in the `@syncfusion/ej2-interactive-chat` package, so no extra package is needed. Create a provider instance and assign it to the [provider](../api/ai-assistview#provider) property of the `AIAssistView`.

Each server-side provider needs a route on your server. The provider posts the request to its `url` plus the service path. The route adds the API key, sends the request to the AI service and streams the answer back, so the key never reaches the browser. Chrome AI runs on the device, so it needs only the component. Check `ChromeAIProvider.isSupported()` before you use it, because only supported browsers offer the built-in model.

Use `OpenAIProvider` for OpenAI, `OpenAICompatibleProvider` for the Chat Completions services, and `AnthropicProvider`, `GeminiProvider`, `CohereProvider` or `BedrockProvider` for the other services. Set `url` to the route that matches the tab you choose.

Choose the provider:

{% tabs %}
{% highlight ts tabtitle="OpenAI" %}
// npm install express
import express, { Request, Response } from 'express';

const app = express();

// Provider url: '/ai/openai/responses'
app.post('/ai/openai/responses', express.text({ type: '*/*', limit: '40mb' }), async (req: Request, res: Response) => {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        body: req.body
    });
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
    for await (const chunk of upstream.body) {
        res.write(chunk);
    }
    res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight ts tabtitle="OpenAI-compatible" %}
// npm install express
// Groq is shown. For Azure OpenAI, Fireworks, Mistral, DeepSeek, xAI or OpenRouter,
// change the service URL and the key.
import express, { Request, Response } from 'express';

const app = express();

// Provider url: '/ai/groq'; the provider adds '/chat/completions'.
app.post('/ai/groq/chat/completions', express.text({ type: '*/*', limit: '40mb' }), async (req: Request, res: Response) => {
    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
        body: req.body
    });
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
    for await (const chunk of upstream.body) {
        res.write(chunk);
    }
    res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
// npm install express
import express, { Request, Response } from 'express';

const app = express();

// Provider url: '/ai/anthropic'; the provider adds '/messages'.
app.post('/ai/anthropic/messages', express.text({ type: '*/*', limit: '40mb' }), async (req: Request, res: Response) => {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01'
        },
        body: req.body
    });
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
    for await (const chunk of upstream.body) {
        res.write(chunk);
    }
    res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
// npm install express
import express, { Request, Response } from 'express';

const app = express();

// Provider url: '/ai/gemini'; the provider posts to '/ai/gemini/<model>:streamGenerateContent?alt=sse'.
app.post('/ai/gemini/:model', express.text({ type: '*/*', limit: '40mb' }), async (req: Request, res: Response) => {
    const model: string = req.params.model;
    if (!/^[\w.-]+:streamGenerateContent$/.test(model)) {
        res.status(404).send('Unknown route');
        return;
    }
    const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}?alt=sse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
        body: req.body
    });
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
    for await (const chunk of upstream.body) {
        res.write(chunk);
    }
    res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
// npm install express
import express, { Request, Response } from 'express';

const app = express();

// Provider url: '/ai/cohere'; the provider adds '/chat'.
app.post('/ai/cohere/chat', express.text({ type: '*/*', limit: '40mb' }), async (req: Request, res: Response) => {
    const upstream = await fetch('https://api.cohere.com/v2/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.COHERE_API_KEY}` },
        body: req.body
    });
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
    for await (const chunk of upstream.body) {
        res.write(chunk);
    }
    res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
// npm install express @aws-sdk/client-bedrock-runtime
// Provider url: '/ai/bedrock'; the provider adds '/<modelId>/converse-stream'.
import express, { Request, Response } from 'express';
import { BedrockRuntimeClient, ConverseStreamCommand } from '@aws-sdk/client-bedrock-runtime';

const app = express();
const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION });

app.post('/ai/bedrock/:modelId/converse-stream', express.json({ limit: '40mb' }), async (req: Request, res: Response) => {
    const response = await client.send(new ConverseStreamCommand({ ...req.body, modelId: req.params.modelId }));
    // The provider reads server-sent events: one event per Bedrock stream event.
    res.setHeader('Content-Type', 'text/event-stream');
    for await (const event of response.stream!) {
        const [name, payload] = Object.entries(event)[0];
        res.write(`event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`);
    }
    res.end();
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
{% highlight ts tabtitle="OpenAI" %}
import { AIAssistView, OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const provider: OpenAIProvider = new OpenAIProvider({
    url: '/ai/openai/responses',
    defaultModel: 'gpt-5-mini'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Groq" %}
import { AIAssistView, OpenAICompatibleProvider } from '@syncfusion/ej2-interactive-chat';

// Groq uses the OpenAI-compatible Chat Completions API. The provider appends /chat/completions to the url.
const provider: OpenAICompatibleProvider = new OpenAICompatibleProvider({
    url: '/ai/groq',
    defaultModel: 'llama-3.3-70b-versatile'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
import { AIAssistView, AnthropicProvider } from '@syncfusion/ej2-interactive-chat';

const provider: AnthropicProvider = new AnthropicProvider({
    url: '/ai/anthropic',
    defaultModel: 'claude-sonnet-4-5'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
import { AIAssistView, GeminiProvider } from '@syncfusion/ej2-interactive-chat';

const provider: GeminiProvider = new GeminiProvider({
    url: '/ai/gemini',
    defaultModel: 'gemini-2.5-flash'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
import { AIAssistView, CohereProvider } from '@syncfusion/ej2-interactive-chat';

const provider: CohereProvider = new CohereProvider({
    url: '/ai/cohere',
    defaultModel: 'command-a-03-2025'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
import { AIAssistView, BedrockProvider } from '@syncfusion/ej2-interactive-chat';

const provider: BedrockProvider = new BedrockProvider({
    url: '/ai/bedrock',
    defaultModel: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0'
});

const aiAssistView: AIAssistView = new AIAssistView({
    provider: provider,
    height: '450px'
});
aiAssistView.appendTo('#placeholder');
{% endhighlight %}
{% highlight ts tabtitle="Chrome AI" %}
import { AIAssistView, ChromeAIProvider } from '@syncfusion/ej2-interactive-chat';
import { select } from '@syncfusion/ej2-base';

// Chrome AI needs no server route and no API key. Check support before you render the component.
if (ChromeAIProvider.isSupported()) {
    const provider: ChromeAIProvider = new ChromeAIProvider();
    const aiAssistView: AIAssistView = new AIAssistView({
        provider: provider,
        height: '450px'
    });
    aiAssistView.appendTo('#placeholder');
} else {
    select('#placeholder').textContent = 'Chrome built-in AI is not available in this browser.';
}
{% endhighlight %}
{% endtabs %}
