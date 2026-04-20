import React from "react";

const importSteps = [
  "Upload a validated template manifest package.",
  "Review which existing blocks can move over automatically.",
  "Confirm manual follow-up actions before switching templates."
] as const;

export default function TemplateImportPage() {
  return (
    <main>
      <h1>Template import</h1>
      <p>
        Bring a new site template into the workspace and review compatibility
        before you switch anything live.
      </p>

      <section aria-labelledby="template-import-summary">
        <h2 id="template-import-summary">Import overview</h2>
        <p>
          This placeholder page is ready for the template import flow. Manifest
          validation and switch planning can plug into this screen next.
        </p>
        <ul>
          {importSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
