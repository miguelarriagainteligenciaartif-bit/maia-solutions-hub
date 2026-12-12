# Architecture rules

- Keep the real-cases header link in a small shared component using the existing language context and navigation label, so all existing headers display the same bilingual destination without replacing their layouts.
- Render real-case video placeholders as aspect-ratio containers without iframes or remote sources until videos are supplied, so the page makes no video requests.
- Keep the public sector-study page self-contained, with scoped styles and restored page metadata on unmount, so it never changes existing pages or shared navigation.