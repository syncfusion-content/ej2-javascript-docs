---
layout: post
title: Getting Started with ##Platform_Name## Emoji Picker | Syncfusion
description: Learn how to get started with the Syncfusion ##Platform_Name## Emoji Picker control in a JavaScript (ES5) application using CDN script and style references.
platform: ej2-javascript
control: Es5 getting started
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with ##Platform_Name## Emoji Picker

This section explains how to create a simple Emoji Picker control in a JavaScript (ES5) application and render its button.

## Dependencies

The following list shows the dependencies of the Emoji Picker control.

```js
|-- @syncfusion/ej2-emoji-picker
    |-- @syncfusion/ej2-base
    |-- @syncfusion/ej2-buttons
    |-- @syncfusion/ej2-inputs
    |-- @syncfusion/ej2-navigations
    |-- @syncfusion/ej2-popups
```

> For npm-based projects, install the package with `npm install @syncfusion/ej2-emoji-picker --save`.

## Using local script and style references

**Step 1:** Create an app folder `quickstart`.

**Step 2:** Get the global scripts and styles from the [Essential Studio<sup style="font-size:70%">&reg;</sup> JavaScript (Essential<sup style="font-size:70%">&reg;</sup> JS 2)](https://www.syncfusion.com/downloads/essential-js2) build installed location.

**Syntax:**
> Dependency Script: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\{DEPENDENCY_PACKAGE_NAME}\dist\global\{DEPENDENCY_PACKAGE_NAME}.min.js`
>
> Control Script: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\ej2-emoji-picker\dist\global\ej2-emoji-picker.min.js`
>
> Control Styles: `**(installed location)**\Syncfusion\Essential Studio\JavaScript - EJ2\{RELEASE_VERSION}\Web (Essential JS 2)\JavaScript\ej2-emoji-picker\styles\fluent2.css`

**Step 3:** Copy the scripts and styles of the Emoji Picker and its dependencies to the `quickstart/resources` folder, and refer to them in the `index.html` file.

**Step 4:** Add an element for the Emoji Picker, and create the control with `new ej.emojipicker.EmojiPicker()`.

## Using CDN links for script and style references

**Step 1:** Create an app folder `quickstart`.

**Step 2:** The global scripts and styles of the controls are hosted on the CDN in the following formats.

**Syntax:**
> Script: `https://cdn.syncfusion.com/ej2/{RELEASE_VERSION}/{PACKAGE_NAME}/dist/global/{PACKAGE_NAME}.min.js`
>
> Styles: `https://cdn.syncfusion.com/ej2/{RELEASE_VERSION}/{PACKAGE_NAME}/styles/fluent2.css`

**Step 3:** Create an `index.html` file in the `quickstart` folder, add the CDN references, add an element for the Emoji Picker, and initialize it as shown below.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/emoji-picker/es5-getting-started-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/emoji-picker/es5-getting-started-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

**Step 4:** Run the `index.html` file in a web browser. It renders the Emoji Picker button. Click the button to open the emoji palette.

{% previewsample "page.domainurl/code-snippet/emoji-picker/es5-getting-started-cs1/index" %}

## Registering a license key

Syncfusion<sup style="font-size:70%">&reg;</sup> Essential<sup style="font-size:70%">&reg;</sup> JS 2 controls require a valid license key. Register it before you create the control:

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY_HERE');
```

> For more information, refer to the [licensing documentation](https://ej2.syncfusion.com/documentation/licensing/license-key-registration).

## See also

* [Emoji items and categories](../emoji-items)
* [Events](../events)
