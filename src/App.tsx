// src/App.tsx
// Demo page: filter users by name using InputField, display in DataTable.

import React from "react";
import { InputField } from "./componets/InputField/InputField";
import { DataTable, Column } from "./componets/DataTable/DataTable";

type User = { id: number; name: string; age: number; email: string };

const initialData: User[] = [
  { id: 1, name: "Alice Johnson", age: 28, email: "alice@example.com" },
  { id: 2, name: "Bob Stone", age: 34, email: "bob@example.com" },
  { id: 3, name: "Cara Lee", age: 22, email: "cara@example.com" },
  { id: 4, name: "Dan Roy", age: 42, email: "dan@example.com" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
];

export default function App() {
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [selected, setSelected] = React.useState<User[]>([]);

  // simple client-side filter
  const data = React.useMemo(
    () =>
      initialData.filter((u) =>
        u.name.toLowerCase().includes(q.toLowerCase().trim())
      ),
    [q]
  );

  // fake loading to show the state
  React.useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(id);
  }, [q]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Frontend Assignment Demo</h1>

      <div className="rounded-2xl border p-4">
        <InputField
          label="Search by name"
          placeholder="Type a name…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          variant="filled"
          clearable
          helperText="Try: Alice, Cara, Dan"
        />
      </div>

      <DataTable<User>
        data={data}
        columns={columns}
        loading={loading}
        selectable
        onRowSelect={setSelected}
      />

      <div className="text-sm text-gray-600">
        Selected rows: {selected.length}
      </div>
    </div>
  );
}
