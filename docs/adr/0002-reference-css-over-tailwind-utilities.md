# Port the reference design as plain CSS classes, not Tailwind utilities

The landing page copies the layout of a retro-neon reference design, which was written as hand-made CSS classes (`.hero`, `.terminal-card`, `.timeline`, …). We copied that CSS into `src/index.css` almost unchanged and use the class names from the component, even though the project has Tailwind set up. The goal was a pixel-for-pixel match, and keeping the reference CSS intact makes it easy to diff against the original when something looks off.

## Considered Options

- **Rewrite everything as Tailwind utilities**: consistent with the rest of the Tailwind/shadcn setup. Rejected because translating about 120 dense CSS rules (clamp() sizes, masks, pseudo-elements, a 760px breakpoint with many overrides) is slow and easy to get subtly wrong, and the result would no longer line up with the reference.

## Consequences

- Tailwind and the shadcn tokens stay available, and the reference palette is set through those tokens. New UI can use utilities, but page sections should follow the existing class pattern so the page stays consistent.
- The CSS is global. Class names must not collide with anything added later.

## Update: the reference design has been replaced

The landing page no longer copies the reference, so matching it pixel for pixel is no longer a goal. It now uses a bento-grid design with the same palette. The decision still stands: page styles stay as plain CSS classes in `src/index.css`, with colours taken from the theme tokens.
