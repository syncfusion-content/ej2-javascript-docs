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
        "SyncfusionCompression": "syncfusion:ej2-compression/dist/ej2-compression.min.js",
        "SyncfusionData": "syncfusion:ej2-data/dist/ej2-data.min.js",
        "SyncfusionFileUtils": "syncfusion:ej2-file-utils/dist/ej2-file-utils.min.js",
        "SyncfusionPdfExport": "syncfusion:ej2-pdf-export/dist/ej2-pdf-export.min.js",
        "SyncfusionSvgBase": "syncfusion:ej2-svg-base/dist/ej2-svg-base.min.js",
        "@syncfusion/ej2-maps": "syncfusion:ej2-maps/dist/ej2-maps.min.js",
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
