import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from ".";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    status: "info",
    variant: "subtle",
    children: "This is an informational message.",
  },
};

export const Success: Story = {
  args: {
    status: "success",
    variant: "subtle",
    children: "Your changes have been saved successfully!",
  },
};

export const Warning: Story = {
  args: {
    status: "warning",
    variant: "subtle",
    children: "Please review your information before proceeding.",
  },
};

export const Error: Story = {
  args: {
    status: "error",
    variant: "subtle",
    children: "There was an error processing your request.",
  },
};

export const SolidInfo: Story = {
  args: {
    status: "info",
    variant: "solid",
    children: "This is a solid informational alert.",
  },
};

export const SolidSuccess: Story = {
  args: {
    status: "success",
    variant: "solid",
    children: "Operation completed successfully!",
  },
};

export const SolidWarning: Story = {
  args: {
    status: "warning",
    variant: "solid",
    children: "Warning: This action cannot be undone.",
  },
};

export const SolidError: Story = {
  args: {
    status: "error",
    variant: "solid",
    children: "Critical error: System failure detected.",
  },
};

export const WithTitle: Story = {
  args: {
    status: "success",
    variant: "subtle",
    children: (
      <>
        <h4 style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>
          Success!
        </h4>
        <p>Your account has been created successfully.</p>
      </>
    ),
  },
};

export const MultiLine: Story = {
  args: {
    status: "error",
    variant: "subtle",
    children: (
      <>
        <h4 style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>
          There were 2 errors with your submission
        </h4>
        <ul style={{ marginLeft: "1.25rem", listStyle: "disc" }}>
          <li>Email address is required</li>
          <li>Password must be at least 8 characters</li>
        </ul>
      </>
    ),
  },
};
