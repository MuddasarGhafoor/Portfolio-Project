// src/components/site/DemoNotice.tsx
// Tells visitors the content is made up. Uses the browser's own popover, so it opens, closes
// (button, Esc or a click outside) and returns focus without any JavaScript.

import { LuInfo } from 'react-icons/lu';

const ID = 'demo-notice';

export default function DemoNotice() {
  return (
    <>
      <button
        type="button"
        popoverTarget={ID}
        aria-label="About this demo"
        title="About this demo"
        className="fixed right-4 bottom-4 z-40 grid size-10 place-items-center rounded-full border border-line-strong bg-surface text-fg-muted shadow-lg shadow-black/20 transition-colors hover:bg-surface-2 hover:text-fg light:shadow-black/10"
      >
        <LuInfo size={18} aria-hidden />
      </button>

      <div
        id={ID}
        popover="auto"
        role="dialog"
        aria-labelledby={`${ID}-title`}
        className="card fixed inset-auto right-4 bottom-17 w-[min(22rem,calc(100vw-2rem))] border-line-strong p-6 text-fg shadow-2xl shadow-black/40 transition-opacity duration-200 starting:open:opacity-0 light:shadow-black/15"
      >
        <h2 id={`${ID}-title`} className="text-lg font-semibold">
          This is a demo site
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          The person, projects, client quotes and numbers shown here are made-up examples, and the contact details and
          links are placeholders.
        </p>
        <button type="button" popoverTarget={ID} popoverTargetAction="hide" className="btn btn-primary btn-sm mt-5">
          Got it
        </button>
      </div>
    </>
  );
}
