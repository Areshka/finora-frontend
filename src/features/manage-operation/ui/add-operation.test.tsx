import { fireEvent, render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import { describe, expect, it, vi } from 'vitest'

import { AddOperation } from './add-operation'

// eslint-disable-next-line @typescript-eslint/naming-convention -- the name of the mocked component
vi.mock('./operation-form-dialog', () => ({ OperationFormDialog: () => <p>the form</p> }))

describe('AddOperation', () => {
  it('brings in the form only after the button is pressed', async () => {
    render(
      <IntlProvider locale="en">
        <AddOperation />
      </IntlProvider>,
    )
    expect(screen.queryByText('the form')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Add an operation' }))

    expect(await screen.findByText('the form')).toBeDefined()
  })
})
