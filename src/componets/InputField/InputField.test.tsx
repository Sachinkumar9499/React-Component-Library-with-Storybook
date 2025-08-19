import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import { InputField, InputFieldProps } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputField>;

// Default story
export const Default: Story = {
  render: (args: InputFieldProps) => {
    const [value, setValue] = useState("");
    return (
      <InputField
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};

// With error
export const WithError: Story = {
  render: (args: InputFieldProps) => {
    const [value, setValue] = useState("");
    return (
      <InputField
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        invalid={true}
        errorMessage="Invalid input"
      />
    );
  },
};
