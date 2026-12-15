import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { UploadFile, type UploadFileProps } from '@/shared/components/ui/upload-file'

const XLSX = {
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
}

const file = new File([new Uint8Array(2048)], 'statement.xlsx')

const Controlled = ({ value: initialValue, onChange: _onChange, ...props }: UploadFileProps) => {
  const [value, setValue] = useState(initialValue)

  return <UploadFile {...props} value={value} onChange={setValue} />
}

/**
 * One file, dropped on the area or chosen by clicking it.
 */
const meta = {
  title: 'ui/UploadFile',
  component: UploadFile,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    value: null,
    accept: XLSX,
    onChange: () => null,
  },
  render: (args) => <Controlled {...args} />,
} satisfies Meta<typeof UploadFile>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = {
  args: { value: file },
}

export const Loading: Story = {
  args: { value: file, loading: true },
}

export const Error: Story = {
  args: { value: file, error: 'This file is not a PrivatBank statement' },
}

export const Disabled: Story = {
  args: { disabled: true },
}
