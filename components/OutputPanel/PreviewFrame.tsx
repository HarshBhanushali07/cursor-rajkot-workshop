interface PreviewFrameProps {
  previewDoc: string | null;
  hasCode: boolean;
}

export function PreviewFrame({ previewDoc, hasCode }: PreviewFrameProps) {
  if (!previewDoc) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-sm text-muted">
        {hasCode
          ? "Preview could not be rendered. Check the code tab."
          : "Generate a component to see the preview."}
      </div>
    );
  }

  return (
    <iframe
      title="Component preview"
      srcDoc={previewDoc}
      sandbox="allow-scripts"
      className="h-full w-full border-0 bg-canvas-soft"
    />
  );
}
