import type { Meta, StoryObj } from "@storybook/react";
import { Card } from ".";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

const SampleContent = () => (
  <>
    <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
      Card Title
    </h3>
    <p style={{ color: "#6b7280" }}>
      This is some sample content inside the card. Cards are containers for
      grouping related information.
    </p>
  </>
);

export const Elevated: Story = {
  args: {
    variant: "elevated",
    children: <SampleContent />,
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    children: <SampleContent />,
  },
};

export const Filled: Story = {
  args: {
    variant: "filled",
    children: <SampleContent />,
  },
};

export const Small: Story = {
  args: {
    variant: "elevated",
    size: "sm",
    children: <SampleContent />,
  },
};

export const Large: Story = {
  args: {
    variant: "elevated",
    size: "lg",
    children: <SampleContent />,
  },
};

export const AsArticle: Story = {
  args: {
    as: "article",
    variant: "elevated",
    children: (
      <>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
          Article Card
        </h2>
        <p style={{ color: "#6b7280", marginBottom: "0.75rem" }}>
          This card is rendered as an &lt;article&gt; element for semantic HTML.
        </p>
        <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
          Published on January 28, 2026
        </p>
      </>
    ),
  },
};

export const Interactive: Story = {
  args: {
    variant: "outlined",
    style: { cursor: "pointer" },
    children: (
      <>
        <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
          Clickable Card
        </h3>
        <p style={{ color: "#6b7280" }}>
          This card has a hover effect. Try hovering over it!
        </p>
      </>
    ),
  },
};
