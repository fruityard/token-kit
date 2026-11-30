/** Page layout for the demo only. The library's own styles live in components/styles.ts. */
export const demoCss = `
html,body{margin:0}
.demo{max-width:1120px;margin:0 auto;padding:0 24px 64px;min-height:100vh}
.demo-bar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:18px 0;border-bottom:1px solid var(--tk-border);position:sticky;top:0;background:var(--tk-bg-ground);z-index:5}
.demo-switches{display:flex;flex-wrap:wrap;gap:10px}
.demo-hero{padding:56px 0 24px}
.demo-hero h1{font-size:clamp(36px,6vw,64px);letter-spacing:-.035em;line-height:1.02;max-width:14ch}
.demo-lede{font-size:18px;line-height:1.6;max-width:62ch;margin:18px 0 24px}
.demo-section{padding:40px 0;border-top:1px solid var(--tk-border);display:flex;flex-direction:column;gap:12px}
.demo-section h2{font-size:clamp(26px,4vw,36px);letter-spacing:-1px;line-height:1.1;margin-bottom:12px}
.demo-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.demo-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.demo-filters{display:flex;flex-wrap:wrap;gap:20px;margin-bottom:8px}
.demo-filters fieldset{border:0;padding:0;margin:0}
.demo-filters legend{font-size:13px;font-weight:600;color:var(--tk-text-primary);margin-bottom:8px}
.demo-note{margin:6px 0 10px;font-size:14px}
.demo-contrast table{width:100%;border-collapse:collapse;font-size:14px}
.demo-contrast th,.demo-contrast td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--tk-border)}
.demo-contrast th{font-size:12px;color:var(--tk-text-primary)}
.demo-contrast{overflow-x:auto}
.demo-swatch{display:inline-grid;place-items:center;width:44px;height:30px;border-radius:8px;border:1px solid;font-weight:700}
.demo-tokens{list-style:none;padding:0;margin:0;display:grid;gap:6px;font-size:13px}
.demo-tokens li{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.demo-dot{width:14px;height:14px;border-radius:50%;border:1px solid var(--tk-border);flex:none}
.mono,.tk-root code{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}
.tk-root code{color:var(--tk-text-primary)}
.demo-foot{padding-top:32px;border-top:1px solid var(--tk-border);font-size:14px}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`;
