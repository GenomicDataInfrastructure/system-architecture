// Options for the governance viewer of this site (not part of pdf.js).
// The governance PDF has no scripts, so PDF scripting (and its sandbox) is off,
// and there is no default document.
document.addEventListener("webviewerloaded", () => {
  const options = window.PDFViewerApplicationOptions;
  options.set("enableScripting", false);
  options.set("defaultUrl", "");
});
