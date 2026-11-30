import { useTheme } from '../components/index.ts';
import { contrastRatio, formatRatio, level } from '../lib/contrast.ts';
import { textPairs } from '../lib/pairs.ts';

/** Re-checks every rendered token pair against WCAG 2.2 each time the brand or mode changes. */
export function ContrastTable() {
  const { colors, brand, mode } = useTheme();
  const rows = textPairs.map((p) => {
    const ratio = contrastRatio(colors[p.fg], colors[p.bg]);
    return { ...p, ratio, pass: ratio >= p.min, lvl: level(ratio) };
  });
  const allPass = rows.every((r) => r.pass);
  return (
    <div className="demo-contrast">
      <p className="demo-note" role="status">
        {brand.name}, {mode}: {allPass ? 'every pair passes' : 'a pair fails'} (checked live in the browser).
      </p>
      <table>
        <caption className="sr-only">Contrast of each token pair</caption>
        <thead>
          <tr>
            <th scope="col">Pair</th>
            <th scope="col">Sample</th>
            <th scope="col">Ratio</th>
            <th scope="col">Needs</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td>
                <span className="demo-swatch" style={{ background: colors[r.bg], color: colors[r.fg], borderColor: colors.border }}>
                  Aa
                </span>
              </td>
              <td className="mono">{formatRatio(r.ratio)}</td>
              <td className="mono">{r.min}:1</td>
              <td>{r.pass ? `Pass · ${r.lvl}` : 'Fail'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
