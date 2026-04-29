function run() {
    const htmlCode = document.getElementById("html-code").value;
    const cssCode = document.getElementById("css-code").value;
    const jsCode = document.getElementById("js-code").value;
    const output = document.getElementById("output-frame");

    // We assemble a complete HTML document string
    const code = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${cssCode}</style>
        </head>
        <body>
            ${htmlCode}
            <script>
                try {
                    ${jsCode}
                } catch (err) {
                    console.error(err);
                }
            <\/script>
        </body>
        </html>
    `;

    // Access the iframe's document and write the code
    const doc = output.contentDocument || output.contentWindow.document;
    doc.open();
    doc.write(code);
    doc.close();
}

// Add event listeners to all textareas
const textareas = document.querySelectorAll("textarea");
textareas.forEach(textarea => {
    textarea.addEventListener("keyup", run);
});

// Run once on load to show initial state
run();