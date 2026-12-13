import type { Meta, StoryObj } from "@storybook/react";
import { Button } from ".";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

const PlusIcon = () => (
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
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Solid: Story = {
  args: {
    variant: "solid",
    children: "Button",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Button",
  },
};

export const Text: Story = {
  args: {
    variant: "text",
    children: "Button",
  },
};

export const Disabled: Story = {
  args: {
    variant: "solid",
    children: "Button",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    variant: "solid",
    children: "Button",
    fullWidth: true,
  },
  parameters: {
    layout: "padded",
  },
};

export const WithIcon: Story = {
  args: {
    variant: "solid",
    children: (
      <>
        <PlusIcon /> Add item
      </>
    ),
  },
};
