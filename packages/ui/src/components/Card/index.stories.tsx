import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from ".";
import { Button } from "../Button";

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
    <CardHeader>
      <CardTitle>Card Title</CardTitle>
      <CardDescription>A short description of the card.</CardDescription>
    </CardHeader>
    <CardContent>
      <p>
        This is some sample content inside the card. Cards are containers for
        grouping related information.
      </p>
    </CardContent>
  </>
);

export const Elevated: Story = {
  args: {
    variant: "elevated",
    children: <SampleContent />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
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

export const WithFooter: Story = {
  args: {
    variant: "outline",
    className: "w-80",
    children: (
      <>
        <CardHeader>
          <CardTitle>Pro plan</CardTitle>
          <CardDescription>Billed monthly</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">€9 / month</p>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Upgrade</Button>
        </CardFooter>
      </>
    ),
  },
};

export const WithAction: Story = {
  args: {
    variant: "outline",
    className: "w-80",
    children: (
      <>
        <CardHeader>
          <CardTitle>Team members</CardTitle>
          <CardDescription>Invite people to your workspace</CardDescription>
          <CardAction>
            <Button variant="text" size="sm">
              Invite
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>No members yet.</p>
        </CardContent>
      </>
    ),
  },
};

export const AsArticle: Story = {
  args: {
    as: "article",
    variant: "elevated",
    children: (
      <>
        <CardHeader>
          <CardTitle>Article Card</CardTitle>
          <CardDescription>Published on January 28, 2026</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This card is rendered as an &lt;article&gt; element for semantic HTML.</p>
        </CardContent>
      </>
    ),
  },
};

export const Interactive: Story = {
  args: {
    variant: "outline",
    className: "cursor-pointer",
    children: (
      <CardHeader>
        <CardTitle>Clickable Card</CardTitle>
        <CardDescription>
          This card has a hover effect. Try hovering over it!
        </CardDescription>
      </CardHeader>
    ),
  },
};
