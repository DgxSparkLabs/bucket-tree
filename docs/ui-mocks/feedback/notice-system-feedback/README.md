# System feedback surfaces

The seven ways the product tells the user something, and the rule for which to use.

## When it shows

The rule is tense. A toast is past tense: it happened and may need undoing. A bar is present tense: the condition is still true. Success is silent. Feedback belongs on the control the user touched.

## Situations

### Toast

![Toast](toast.svg)

Lifetime six seconds, dismisses itself. There is one toast slot: a new toast replaces the old one and restarts the timer.

### Persistent bar

![Persistent bar](persistent-bar.svg)

Stays until the condition clears. Not dismissible.

### Dismissible banner

![Dismissible banner](dismissible-banner.svg)

Shows when the view is not the default and the user did not set it. The user can dismiss it.

### Inline error

![Inline error](inline-error.svg)

Sits at the input that is wrong and stays until fixed. draft: not fixed by the document. The document gives no picture. The wording here is an example.

### Disabled control with its reason

![Disabled control with its reason](disabled-with-reason.svg)

Every disabled control carries its reason, for example *Select — filter first* and *Too big for a URL — use Download*. draft: not fixed by the document. The place of the reason.

### Drag hint

![Drag hint](drag-hint.svg)

Tells what will happen if the user lets go. draft: not fixed by the document. The document gives no picture or text.

### Status bar

![Status bar](status-bar.svg)

Ambient facts: the bucket count, the maximum depth and the selected short id. draft: not fixed by the document. The layout.

### Toast texts

![Toast texts](toast-texts.svg)

Every toast the document lists, in one place.

### Bars and banners, with their texts

![Bars and banners, with their texts](bars-and-banners-texts.svg)

The dismissible banners the document lists, and the persistent bar *disconnected — the main window closed*. The other persistent bars have their own folders: [autosave failed](../../persistence/bar-autosave-failed/) and [unreadable board](../../persistence/dialog-unreadable-board/).

## Rules in the document

- PRD section 9.10, *System feedback*: toast 6 seconds; persistent bar not dismissible; dismissible banner; inline error; disabled with reason; drag hint; status bar.

## Still to be decided

- The colours of the surfaces. The document names the surfaces and not their colours: the dark toast and the tinted bars are drafts.
