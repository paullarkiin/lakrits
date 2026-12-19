import type { Meta, StoryObj } from "@storybook/react";
import { Input } from ".";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outline", "filled", "flushed"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    error: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Outline: Story = {
  args: {
    variant: "outline",
    placeholder: "Enter text...",
  },
};

export const Filled: Story = {
  args: {
    variant: "filled",
    placeholder: "Enter text...",
  },
};

export const Flushed: Story = {
  args: {
    variant: "flushed",
    placeholder: "Enter text...",
  },
};

export const WithError: Story = {
  args: {
    variant: "outline",
    error: true,
    placeholder: "Enter text...",
    defaultValue: "Invalid input",
  },
};

export const Disabled: Story = {
  args: {
    variant: "outline",
    placeholder: "Enter text...",
    disabled: true,
  },
};

export const Small: Story = {
  args: {
    variant: "outline",
    size: "sm",
    placeholder: "Small input...",
  },
};

export const Large: Story = {
  args: {
    variant: "outline",
    size: "lg",
    placeholder: "Large input...",
  },
};
