System.config({
    transpiler: "typescript",
    typescriptOptions: {
        compilerOptions: {
            target: "umd",
            module: "commonjs",
            moduleResolution: "node",
            emitDecoratorMetadata: true,
            experimentalDecorators: true
        }
    },
    paths: {
        "syncfusion:": "https://cdn.syncfusion.com/ej2/36.1.28/"
    },
    map: {
        main: "index.ts",
        typescript: "https://unpkg.com/typescript@2.2.2/lib/typescript.js",
        "SyncfusionBase": "syncfusion:ej2-base/dist/ej2-base.min.js",
        "SyncfusionBarcodeGenerator": "syncfusion:ej2-barcode-generator/dist/ej2-barcode-generator.min.js",
        "SyncfusionButtons": "syncfusion:ej2-buttons/dist/ej2-buttons.min.js",
        "SyncfusionCalendars": "syncfusion:ej2-calendars/dist/ej2-calendars.min.js",
        "SyncfusionCompression": "syncfusion:ej2-compression/dist/ej2-compression.min.js",
        "SyncfusionData": "syncfusion:ej2-data/dist/ej2-data.min.js",
        "SyncfusionDropdowns": "syncfusion:ej2-dropdowns/dist/ej2-dropdowns.min.js",
        "SyncfusionExcelExport": "syncfusion:ej2-excel-export/dist/ej2-excel-export.min.js",
        "SyncfusionFileUtils": "syncfusion:ej2-file-utils/dist/ej2-file-utils.min.js",
        "SyncfusionFilemanager": "syncfusion:ej2-filemanager/dist/ej2-filemanager.min.js",
        "SyncfusionGrids": "syncfusion:ej2-grids/dist/ej2-grids.min.js",
        "SyncfusionInputs": "syncfusion:ej2-inputs/dist/ej2-inputs.min.js",
        "SyncfusionInplaceEditor": "syncfusion:ej2-inplace-editor/dist/ej2-inplace-editor.min.js",
        "SyncfusionLayouts": "syncfusion:ej2-layouts/dist/ej2-layouts.min.js",
        "SyncfusionLists": "syncfusion:ej2-lists/dist/ej2-lists.min.js",
        "SyncfusionNavigations": "syncfusion:ej2-navigations/dist/ej2-navigations.min.js",
        "SyncfusionNotifications": "syncfusion:ej2-notifications/dist/ej2-notifications.min.js",
        "SyncfusionPdfExport": "syncfusion:ej2-pdf-export/dist/ej2-pdf-export.min.js",
        "SyncfusionPopups": "syncfusion:ej2-popups/dist/ej2-popups.min.js",
        "SyncfusionProgressbar": "syncfusion:ej2-progressbar/dist/ej2-progressbar.min.js",
        "SyncfusionQuerybuilder": "syncfusion:ej2-querybuilder/dist/ej2-querybuilder.min.js",
        "SyncfusionRichtexteditor": "syncfusion:ej2-richtexteditor/dist/ej2-richtexteditor.min.js",
        "SyncfusionSplitbuttons": "syncfusion:ej2-splitbuttons/dist/ej2-splitbuttons.min.js",
        "SyncfusionSvgBase": "syncfusion:ej2-svg-base/dist/ej2-svg-base.min.js",
        "@syncfusion/ej2-pdfviewer": "syncfusion:ej2-pdfviewer/dist/ej2-pdfviewer.min.js",
        "@syncfusion/ej2-webmcp": "syncfusion:ej2-webmcp/dist/global/ej2-webmcp.min.js"
    },
    meta: {
        "https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2.min.js": {
            format: "global"
        },
        "https://cdn.syncfusion.com/ej2/36.1.28/ej2-webmcp/dist/global/ej2-webmcp.min.js": {
            format: "global",
            exports: "ej.webmcp",
            deps: ["syncfusion:dist/ej2.min.js"]
        }
    }
});

System.import('syncfusion:dist/ej2.min.js').then(function () {
    return System.import('syncfusion:ej2-webmcp/dist/global/ej2-webmcp.min.js');
}).then(function () {
    return System.import('index.ts');
}).catch(console.error.bind(console)).then(function () {
    document.getElementById('loader').style.display = "none";
    document.getElementById('container').style.visibility = "visible";
});
