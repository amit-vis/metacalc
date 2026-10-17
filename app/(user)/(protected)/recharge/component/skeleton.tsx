export function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <tr key={i} className="border-b border-slate-800/60">
          {Array.from({ length: 7 }).map((__, j) => (
            <td key={j} className="px-5 py-4">
              <div className="h-4 rounded bg-slate-800 animate-pulse" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}