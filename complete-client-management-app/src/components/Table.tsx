import { ReactNode } from 'react';

interface Column<T> {
  label: string;
  accessor: keyof T;
  render?: (item: T) => ReactNode;
}

interface Props<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function Table<T extends { id: string }>({ data, columns, onEdit, onDelete }: Props<T>) {
  return (
    <table className="mt-4 w-full border text-sm">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.accessor)} className="border p-2 text-left">{col.label}</th>
          ))}
          {(onEdit || onDelete) && <th className="border p-2">Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id} className="border-t">
            {columns.map((col) => (
              <td key={String(col.accessor)} className="p-2">
                {col.render ? col.render(row) : (row[col.accessor] as ReactNode)}
              </td>
            ))}
            {(onEdit || onDelete) && (
              <td className="p-2 space-x-2">
                {onEdit && <button onClick={() => onEdit(row.id)} className="text-blue-500 hover:underline">Edit</button>}
                {onDelete && <button onClick={() => onDelete(row.id)} className="text-red-500 hover:underline">Delete</button>}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
