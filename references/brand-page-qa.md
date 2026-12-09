# Brand Page QA

Use this reference for landing pages, marketing sites, portfolios, campaign pages, and comparable brand surfaces when hero, navigation, CTA, or release-candidate QA is in scope. Do not apply these marketing-page checks to dashboards, dense product UI, native app flows, or small tactical edits.

## Direction

- Confirm the audience, page job, conversion intent, existing brand authority, relevant references, and accessibility or regulatory constraints before composing.
- Calibrate composition variance, motion intensity, and information density to the brief. These are judgment axes, not fixed numeric defaults.
- Give a brand page one page-level memory anchor when it strengthens the brief: a distinctive composition, visual object, interaction, image treatment, or narrative device. Do not add novelty merely to satisfy this check.

## First View and Navigation

- At intended desktop sizes, the primary value proposition and primary CTA should be visible in the initial viewport. Fix copy length, type scale, asset scale, and spacing together instead of hiding the CTA below the fold.
- Keep desktop navigation readable on one line when the information architecture permits. If it does not fit, simplify secondary items or use an intentional menu rather than wrapping labels.
- Keep navigation height proportional to the viewport; a large navigation bar needs a clear brand reason.
- Give every multi-column or asymmetric section an explicit narrow-screen composition. Preserve complete business-critical names and labels instead of shrinking them to illegibility or truncating them by default.

## Copy and Actions

- Keep a CTA label on one line at desktop. Shorten or widen it when necessary.
- Use one stable label for the same action across navigation, hero, and footer. Do not create apparent choices that lead to the same outcome.
- Re-read every visible string for grammar, unclear referents, forced metaphors, invented precision, mismatched voice, and copy that sounds thoughtful without saying anything. Prefer a plain functional sentence when a clever line is not clear.
- Preserve approved brand, legal, consent, and product copy unless rewriting it is explicitly in scope.

## Imagery and Proof

- When the brief or composition needs supporting imagery, use suitable local/source-native assets first and verified official or traceable external assets second. When those sources are insufficient and a custom conceptual, explanatory, process, object, or atmosphere visual would improve clarity, prioritize the current built-in `$imagegen` capability. Use image generation at this fallback stage by default; image-free sections remain valid when imagery adds no clarity.
- Keep generated assets in a content-support role. Use real product screenshots, data figures, official documents, logos, real people, and event evidence for factual proof.
- Do not present a styled collection of placeholder rectangles as a real product screenshot. Use a real screenshot, a functioning component preview, a clearly labeled concept image, or an explicit asset placeholder.
- Use real company logos only for verified social proof. Invented names, marks, metrics, testimonials, and customer relationships must not be presented as evidence.
- Verify that images, fonts, logos, and external links load. Keep faces and essential product details visible after responsive cropping.

## Interaction and Accessibility

- Check button, link, form, placeholder, helper, focus, error, and disabled-state contrast against the actual section background.
- Use persistent labels for form fields; placeholders do not replace labels.
- Preserve keyboard access, visible focus, appropriate tap targets, reduced motion, and a readable solid-fill fallback for transparent material.
- Implement loading, empty, error, disabled, and success states only where the page contains the corresponding interaction or data dependency; do not fabricate states for a static marketing surface.

## Proportional Verification

- Inspect the actual rendered page at intended desktop and narrow widths. Check focal hierarchy, text fit, CTA visibility, navigation behavior, overflow, cropping, and repeated layout rhythm.
- Run existing project checks after implementation. Use Lighthouse or equivalent performance audits for public/release candidates, performance-sensitive work, or when explicitly requested; do not make a full audit a prerequisite for every tactical edit.
- Report implemented, locally verified, uploaded, and published states separately. A screenshot or local browser pass is visual evidence, not proof of deployment or publication.
