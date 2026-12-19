---
layout: post
title: Exporting and Importing | ##Platform_Name## Form Builder | Syncfusion
description: Learn how to import and export form schemas in the ##Platform_Name## Form Builder control to reuse forms in Form Renderer or edit existing form schemas.
platform: ej2-javascript
control: Exporting and Importing
publishingplatform: ##Platform_Name##
documentation: ug
domainurl: ##DomainURL##
---

# Exporting and Importing in ##Platform_Name## Form Builder component

The Form Builder supports exporting the generated form schema for reuse in the Form Renderer control and importing an existing schema back into the builder for further editing.

## Export form schema

You can export the generated form schema by clicking the **Export** button in the toolbar at the top of the Form Builder control. The exported schema includes the form structure, field configuration, and other properties required to recreate the form.

You can use the exported schema in the Form Renderer control to render the same form at runtime.

### Disabling the export
{% if page.publishingplatform == "typescript" %}
Exporting can be disabled in the Form Builder component by setting the [allowExport](https://ej2.syncfusion.com/documentation/api/form-builder/index-default#allowexport) property to `false`. The default value of the property is `true`.
{% elsif page.publishingplatform == "javascript" %}
Exporting can be disabled in the Form Builder component by setting the [allowExport](https://ej2.syncfusion.com/javascript/documentation/api/form-builder/index-default#allowexport) property to `false`. The default value of the property is `true`.
{% endif %}

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/form-builder/export-import-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/form-builder/export-import-cs1" %}
{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/form-builder/export-import-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/form-builder/export-import-cs1" %}
{% endif %}

## Import form schema

A form schema can be imported into the Form Builder component using the **Import** button in the top toolbar. This feature allows users to load a complete form schema, reuse previously exported schemas, and modify them as needed.

![Import schema dialog](./images/form-builder-import-schema.png)

The import process validates the schema before applying it to the Form Builder. If the JSON is invalid or the schema is unsupported, the import is rejected, and the existing form remains unchanged.

File upload is disabled by default. Set `enableFileUploadImport` to `true` to enable the upload option.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/form-builder/export-import-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/form-builder/export-import-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% endif %}

### Setting form schema programmatically

{% if page.publishingplatform == "typescript" %}
To import a form, assign the exported schema to the [schema](https://ej2.syncfusion.com/documentation/api/form-builder/index-default#schema) property of the Form Builder. This loads the form definition into the builder so that you can continue editing it.
{% elsif page.publishingplatform == "javascript" %}
To import a form, assign the exported schema to the [schema](https://ej2.syncfusion.com/javascript/documentation/api/form-builder/index-default#schema) property of the Form Builder. This loads the form definition into the builder so that you can continue editing it.
{% endif %}

The following example shows how to import a schema object to the Form Builder.

{% if page.publishingplatform == "typescript" %}

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/form-builder/export-import-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/form-builder/export-import-cs2" %}
{% elsif page.publishingplatform == "javascript" %}

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/form-builder/export-import-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/form-builder/export-import-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/form-builder/export-import-cs2" %}
{% endif %}

![Import schema property](./images/form-builder-schema-import.png)