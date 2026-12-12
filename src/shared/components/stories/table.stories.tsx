import type { Meta, StoryObj } from '@storybook/react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table'
import { TextBase } from '@/shared/components/primitives/text-base'

const invoices = [
  {
    invoice: 'INV001',
    paymentStatus: 'Paid',
    totalAmount: '$250.00',
    paymentMethod: 'Credit Card',
  },
  {
    invoice: 'INV002',
    paymentStatus: 'Pending',
    totalAmount: '$150.00',
    paymentMethod: 'PayPal',
  },
  {
    invoice: 'INV003',
    paymentStatus: 'Unpaid',
    totalAmount: '$350.00',
    paymentMethod: 'Bank Transfer',
  },
  {
    invoice: 'INV004',
    paymentStatus: 'Paid',
    totalAmount: '$450.00',
    paymentMethod: 'Credit Card',
  },
]

/**
 * Powerful table and datagrids built using TanStack Table.
 */
const meta = {
  title: 'ui/Table',
  component: Table,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7517-3715&m=dev',
    },
  },
  render: (args) => (
    <Table className="w-full" {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>
            <TextBase>Invoice</TextBase>
          </TableHead>
          <TableHead>
            <TextBase>Status</TextBase>
          </TableHead>
          <TableHead>
            <TextBase>Method</TextBase>
          </TableHead>
          <TableHead>
            <TextBase className="text-end">Amount</TextBase>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow className="h-[48px]" key={invoice.invoice}>
            <TableCell>
              <TextBase className="font-medium">{invoice.invoice}</TextBase>
            </TableCell>
            <TableCell>
              <TextBase>{invoice.paymentStatus}</TextBase>
            </TableCell>
            <TableCell>
              <TextBase>{invoice.paymentMethod}</TextBase>
            </TableCell>
            <TableCell>
              <TextBase className="text-end">{invoice.totalAmount}</TextBase>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the table.
 */
export const Default: Story = {}
