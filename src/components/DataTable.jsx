import React from 'react';

export default function DataTable({ rows }) {
  const headings = ['Activity / Name', 'Date / Value', 'Organization / Detail', 'Hours / Members', 'Status'];
  return <div className="table-wrap"><table><thead><tr>{headings.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{j === 4 ? <span className="status"><i />{cell}</span> : cell}</td>)}</tr>)}</tbody>
  </table></div>;
}
