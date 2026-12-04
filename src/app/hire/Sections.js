import { engagementModels, comparison } from "../../data/hire";

export function EngagementModels() {
  return (
    <section className="hire-section">
      <div className="eyebrow">Ways to hire</div>
      <h2 className="hire-title">Pick what fits the work.</h2>
      <div className="hire-models">
        {engagementModels.map((model) => (
          <div className="hire-model" key={model.name}>
            <span className="hire-model__name">{model.name}</span>
            <h3>{model.title}</h3>
            <p>{model.body}</p>
            <div className="hire-model__best">{model.best}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Comparison() {
  return (
    <section className="hire-section">
      <div className="eyebrow">Compare</div>
      <h2 className="hire-title">Why not just hire?</h2>
      <table className="hire-table">
        <thead>
          <tr>
            <td />
            {comparison.columns.map((column) => (
              <th scope="col" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, i) => (
                <td data-label={comparison.columns[i]} key={comparison.columns[i]}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
