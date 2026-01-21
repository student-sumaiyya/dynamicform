import type { Meta, StoryObj } from '@storybook/react';
import { DynamicForm } from './DynamicForm';
import type { FormSchema } from './types';

const meta = {
  title: 'Components/DynamicForm',
  component: DynamicForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DynamicForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleSchema: FormSchema = {
  title: "User Registration",
  fields: [
    {
      id: "fullName",
      type: "text",
      label: "Full Name",
      required: true,
      placeholder: "Jane Doe",
      description: "Enter your legal name."
    },
    {
      id: "role",
      type: "select",
      label: "Job Role",
      required: true,
      dataSource: "/api/roles",
      description: "Options load asynchronously."
    },
    {
      id: "bio",
      type: "textarea",
      label: "Biography",
      required: false,
      placeholder: "Tell us about yourself..."
    }
  ]
};

export const Default: Story = {
  args: {
    schema: sampleSchema,
    onSubmit: (data: any) => {
      alert(`Form Submitted:\n${JSON.stringify(data, null, 2)}`);
    },
  },
};