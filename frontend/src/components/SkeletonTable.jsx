import React from 'react'

function SkeletonRow({ columns = 4 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, idx) => (
        <td key={idx} className="td">
          <div className="h-4 w-full max-w-[200px] rounded bg-muted animate-pulse" />
        </td>
      ))}
    </tr>
  )
}

function SkeletonTable({ columns = 4, rows = 6 }) {
  return (
    <div className="card overflow-hidden">
      <table className="table">
        <thead>
          <tr>
            {Array.from({ length: columns }).map((_, idx) => (
              <th key={idx} className="th">
                <div className="h-4 w-24 rounded bg-muted" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <SkeletonRow key={r} columns={columns} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SkeletonTable
