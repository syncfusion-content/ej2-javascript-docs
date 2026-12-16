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
    map: {
        main: "index.ts",
        typescript: "https://unpkg.com/typescript@2.2.2/lib/typescript.js",
        // The WebMCP script works with the controls of ej2.min.js, so both packages come from the page globals.
        "@syncfusion/ej2-richtexteditor": "ej2-richtexteditor-global.js",
        "@syncfusion/ej2-webmcp": "ej2-webmcp-global.js"
    }
});

System.import('index.ts').catch(console.error.bind(console)).then(function () {
    document.getElementById('loader').style.display = "none";
    document.getElementById('container').style.visibility = "visible";
});
