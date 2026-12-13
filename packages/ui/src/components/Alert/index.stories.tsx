import type { Meta, StoryObj } from "@storybook/react";
import { Alert, AlertDescription, AlertTitle } from ".";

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

const InfoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);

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
        <AlertTitle>Success!</AlertTitle>
        <AlertDescription>
          Your account has been created successfully.
        </AlertDescription>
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
        <AlertTitle>There were 2 errors with your submission</AlertTitle>
        <AlertDescription>
          <ul className="ml-5 list-disc">
            <li>Email address is required</li>
            <li>Password must be at least 8 characters</li>
          </ul>
        </AlertDescription>
      </>
    ),
  },
};

export const WithIcon: Story = {
  args: {
    status: "info",
    variant: "subtle",
    children: (
      <>
        <InfoIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          A leading icon gets its own column next to the title and description.
        </AlertDescription>
      </>
    ),
  },
};
