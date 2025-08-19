// Storybook stories for InputField that only use existing props,
// so TS won't complain about unknown properties.

import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

// Use `satisfies` so TS checks props against InputField's actual type.
const meta = {
  title: "Components/InputField",
  component: InputField,
  args: {
    label: "Email",
    placeholder: "Enter your email",
    value: "",
  },
  argTypes: {
    onChange: { action: "changed" }, // logs in Actions panel
  },
} satisfies Meta<typeof InputField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    value: "Alice",
  },
};
