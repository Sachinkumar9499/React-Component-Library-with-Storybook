// InputField.test.tsx
// ✅ Unit tests for InputField component using React Testing Library + Jest

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom"; // adds custom matchers
import { InputField } from "../InputField/InputField";
 // <-- adjust path if different

describe("InputField Component", () => {
  test("renders input with label", () => {
    render(<InputField label="Username" value="" onChange={() => {}} />);

    // check label
    expect(screen.getByText("Username")).toBeInTheDocument();

    // check input exists
    const inputElement = screen.getByRole("textbox");
    expect(inputElement).toBeInTheDocument();
  });

  test("shows error message when error prop is passed", () => {
    render(<InputField label="Email" value="" onChange={() => {}} errorMessage="Invalid email" />);

    // check error
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });

  test("calls onChange when typing", () => {
    const handleChange = jest.fn();
    render(<InputField label="Name" value="" onChange={handleChange} />);

    const inputElement = screen.getByRole("textbox");

    // simulate typing
    fireEvent.change(inputElement, { target: { value: "Sachin" } });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});

