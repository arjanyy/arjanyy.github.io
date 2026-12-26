import { useState, type FormEvent } from 'react'
import { Play } from 'lucide-react'
export function solve(c: number, start: number) {
  const rows: { x: number; fx: number }[] = []
  if (!(c > 0) || !Number.isFinite(c) || !Number.isFinite(start))
    return { rows, message: 'Enter a positive number and a starting guess.' }
  const f = (t: number) => t * t - c
  let x = start
  for (let i = 0; i <= 40; i++) {
    const fx = f(x)
    if (!Number.isFinite(fx)) break
    rows.push({ x, fx })
    if (Math.abs(fx) <= 1e-12 * c) {
      const root = Math.abs(x)
      return {
        rows,
        message:
          '√' +
          c +
          ' ≈ ' +
          Number(root.toPrecision(12)) +
          ' after ' +
          i +
          (i === 1 ? ' step.' : ' steps.'),
      }
    }
    const d = f(x + fx) - fx
    if (!Number.isFinite(d) || d === 0) break
    x -= (fx * fx) / d
  }
  return {
    rows,
    message: 'The iteration stopped without converging. Try a starting guess closer to the root.',
  }
}

export function Demo() {
  const [state, setState] = useState(() => solve(2, 1.5))
  function run(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    const number = (key: string) => (String(values.get(key)).trim() ? Number(values.get(key)) : NaN)
    setState(solve(number('c'), number('x0')))
  }
  return (
    <div id="demo">
      <p>
        Approximate a root of x² − c = 0 without taking a derivative. The result shows the magnitude
        of the root.
      </p>
      <form onSubmit={run} className="demo-controls" noValidate>
        <label>
          Number c<input type="number" step="any" id="c" name="c" defaultValue={2} />
        </label>
        <label>
          Starting guess x₀
          <input type="number" step="any" id="x0" name="x0" defaultValue={1.5} />
        </label>
        <button className="btn primary" id="go">
          <Play />
          Run the method
        </button>
      </form>
      <p role="status" id="msg">
        {state.message}
      </p>
      {state.rows.length > 0 && (
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Iteration results">
          <table aria-label="Steffensen iterations">
            <thead>
              <tr>
                <th>Step</th>
                <th>x</th>
                <th>f(x)</th>
              </tr>
            </thead>
            <tbody id="rows">
              {state.rows.map(({ x, fx }, i) => (
                <tr key={i}>
                  <td>{i}</td>
                  <td>{x.toPrecision(10)}</td>
                  <td>{fx.toExponential(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
