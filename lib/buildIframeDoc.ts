export function buildIframeDoc(code: string): string {
  const stripped = code
    .replace(/^import\s+.*?from\s+['"].*?['"];?\s*$/gm, "")
    .replace(/export\s+default\s+/, "const __PreviewComponent__ = ")
    .trim();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #fafaf7; color: #26251e; }
    #root { min-height: 100vh; padding: 16px; }
    .preview-error { color: #cf2d56; font-size: 14px; padding: 16px; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel" data-presets="react,typescript">
    const { useState, useEffect, useRef, useCallback, useMemo } = React;

    try {
      ${stripped}

      if (typeof __PreviewComponent__ !== "undefined") {
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(React.createElement(__PreviewComponent__));
      } else {
        document.getElementById("root").innerHTML =
          '<p class="preview-error">No default export found. Check the code tab.</p>';
      }
    } catch (err) {
      document.getElementById("root").innerHTML =
        '<p class="preview-error">Preview error: ' + (err.message || "Unknown error") + '</p>';
    }
  </script>
</body>
</html>`;
}
