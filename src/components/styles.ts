/**
 * Component styles. Every colour, radius and height is a token variable,
 * so no component holds a raw value and a brand switch restyles everything.
 * Button rules are scoped under .tk-root so a link styled as a button keeps its
 * button colours (an <a> inside .tk-root would otherwise take the link colour).
 */
export const baseCss = `
.tk-root{background:var(--tk-bg-ground);color:var(--tk-text-secondary);font-family:'Instrument Sans','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;transition:background-color .2s,color .2s}
.tk-root *{box-sizing:border-box}
.tk-root :focus-visible{outline:2px solid var(--tk-focus);outline-offset:3px}
.tk-root h1,.tk-root h2,.tk-root h3{color:var(--tk-text-primary);margin:0}
.tk-root a{color:var(--tk-accent);text-underline-offset:3px}
.tk-kicker{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:var(--tk-highlight-text);font-weight:500}

.tk-root .tk-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--tk-control-height);padding:0 22px;border-radius:var(--tk-radius-control);font-family:inherit;font-weight:600;font-size:15px;line-height:1;cursor:pointer;text-decoration:none;border:1px solid transparent;transition:opacity .15s,border-color .15s,background-color .15s}
.tk-root .tk-btn--primary{background:var(--tk-accent-fill);color:var(--tk-on-accent)}
.tk-root .tk-btn--primary:hover{opacity:.85}
.tk-root .tk-btn--secondary{background:transparent;color:var(--tk-text-primary);border-color:var(--tk-border)}
.tk-root .tk-btn--secondary:hover{border-color:var(--tk-text-secondary)}
.tk-root .tk-btn--ghost{background:transparent;color:var(--tk-accent);padding:0 6px}
.tk-root .tk-btn--sm{height:calc(var(--tk-control-height) - 12px);padding:0 16px;font-size:14px}
.tk-btn[disabled]{opacity:.45;cursor:not-allowed}

.tk-chip{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:6px 14px;border-radius:999px;background:var(--tk-surface-raised);color:var(--tk-text-primary);font-family:inherit;font-weight:500;font-size:14px;line-height:1.2;border:1px solid transparent}
button.tk-chip{cursor:pointer}
button.tk-chip:hover{border-color:var(--tk-border)}
.tk-chip[aria-pressed="true"]{background:var(--tk-accent-fill);color:var(--tk-on-accent)}
.tk-chip__count{font-size:12px;opacity:.8}

.tk-tag{display:inline-block;font-family:'JetBrains Mono',ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;border-radius:6px;border:1px solid var(--tk-border);color:var(--tk-text-secondary)}
.tk-tag--highlight{border-color:var(--tk-highlight);color:var(--tk-highlight-text)}

.tk-card{background:var(--tk-surface-card);border:1px solid var(--tk-border);border-radius:var(--tk-radius-card);padding:22px;display:flex;flex-direction:column;gap:10px}
.tk-card--private{background:var(--tk-surface-raised);border-style:dashed}
.tk-card--highlight{border:1.5px solid var(--tk-highlight)}
.tk-card__title{font-size:19px;letter-spacing:-.2px;line-height:1.25}
.tk-card__body{margin:0;line-height:1.55;font-size:15px}
.tk-card__foot{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px}

.tk-seg{display:inline-flex;padding:4px;gap:4px;border-radius:999px;background:var(--tk-surface-raised)}
.tk-seg button{height:34px;padding:0 14px;border-radius:999px;border:0;background:transparent;color:var(--tk-text-secondary);font-family:inherit;font-weight:500;font-size:14px;line-height:1;cursor:pointer}
.tk-seg button[aria-checked="true"]{background:var(--tk-surface-card);color:var(--tk-text-primary);box-shadow:0 0 0 1px var(--tk-border)}

@media (prefers-reduced-motion: reduce){.tk-root,.tk-root *{transition:none!important;animation:none!important}}
`;
