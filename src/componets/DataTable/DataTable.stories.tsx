import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";

// Default Storybook metadata
const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

// Playground story with example data
export const Playground: Story = {
  args: {
    columns: [
      { accessorKey: "id", header: "ID" },       
      { accessorKey: "name", header: "Name" },   
      { accessorKey: "email", header: "Email" }, 
    ],
    data: [
      { id: 1, name: "Alice", email: "alice@example.com" },
      { id: 2, name: "Bob", email: "bob@example.com" },
      { id: 3, name: "Charlie", email: "charlie@example.com" },
    ],
  },
};
