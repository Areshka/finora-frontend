'use client'

import { File as FileIcon, UploadCloud, X } from 'lucide-react'
import { ReactNode, useState } from 'react'
import { type Accept, type FileRejection, useDropzone } from 'react-dropzone'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Loader } from '@/shared/components/ui/loader'
import { cn } from '@/shared/lib/utils'

const DEFAULT_MAX_SIZE = 1024 * 1024 * 5

export interface UploadFileProps {
  value: File | null
  onChange: (file: File | null) => void
  /** MIME types with their extensions; the dialog and the drop take only these. */
  accept: Accept
  /** In bytes. */
  maxSize?: number
  description?: ReactNode
  disabled?: boolean
  loading?: boolean
  /** An error about the chosen file, found after it was taken. */
  error?: string | null
  testID?: string
}

/** One file, dropped on the area or chosen by clicking it. */
export const UploadFile = ({
  value,
  onChange,
  accept,
  maxSize = DEFAULT_MAX_SIZE,
  description,
  disabled = false,
  loading = false,
  error,
  testID,
}: UploadFileProps) => {
  const intl = useIntl()
  const [dropError, setDropError] = useState<string>()

  const isDisabled = disabled || loading
  const errorMessage = dropError ?? error
  const formats = Object.values(accept).flat().join(', ')
  const limit = intl.formatNumber(maxSize / 1024 / 1024, {
    style: 'unit',
    unit: 'megabyte',
    maximumFractionDigits: 1,
  })

  const rejectionMessage = ({ errors }: FileRejection) => {
    switch (errors[0]?.code) {
      case 'file-too-large':
        return intl.formatMessage(
          { id: 'upload.tooLarge', defaultMessage: 'The file is larger than {limit}' },
          { limit },
        )
      case 'too-many-files':
        return intl.formatMessage({
          id: 'upload.tooMany',
          defaultMessage: 'Choose one file',
        })
      default:
        return intl.formatMessage(
          { id: 'upload.invalidType', defaultMessage: 'Only {formats} files are accepted' },
          { formats },
        )
    }
  }

  const { isDragActive, getRootProps, getInputProps } = useDropzone({
    accept,
    maxSize,
    multiple: false,
    disabled: isDisabled,
    onDrop: ([file], [rejection]) => {
      setDropError(rejection ? rejectionMessage(rejection) : undefined)
      if (file) onChange(file)
    },
  })

  return (
    <div className="w-full flex flex-col gap-2" data-testid={testID}>
      <div
        {...getRootProps({ role: 'button', 'aria-disabled': isDisabled })}
        className={cn(
          'relative flex flex-col items-center justify-center py-6 px-6 sm:px-10 md:px-24 cursor-pointer',
          'bg-background border border-dashed border-muted-foreground hover:bg-info hover:border-info-border hover:transition-colors rounded-theme-lg',
          isDragActive && 'bg-info border-info-border',
          errorMessage && 'border-destructive hover:border-destructive',
          isDisabled &&
            'opacity-50 cursor-not-allowed hover:bg-background hover:border-muted-foreground',
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-2">
          <Icon as={UploadCloud} className="h-6 w-6 text-primary" strokeWidth={1.5} />
          <p className="text-center text-body4-medium py-1">
            <FormattedMessage
              id="upload.title"
              defaultMessage="Drag a file here or click to choose"
            />
          </p>
          <p className="text-center text-body4-normal text-muted-foreground py-1">
            <FormattedMessage
              id="upload.limits"
              defaultMessage="{formats}, no more than {limit}"
              values={{ formats, limit }}
            />
            {description ? <span className="block">{description}</span> : null}
          </p>
        </div>
      </div>

      {errorMessage ? (
        <p role="alert" className="text-body5-normal text-destructive">
          {errorMessage}
        </p>
      ) : null}

      {value ? (
        <div
          className={cn(
            'flex flex-row items-start gap-2 bg-card rounded-theme-lg border p-3',
            error && 'border-destructive',
          )}
          title={value.name}
        >
          <Icon as={FileIcon} className="h-6 w-6 shrink-0" />
          <div className="flex flex-col flex-1 min-w-0">
            <p className="line-clamp-1 wrap-anywhere text-body4-medium text-foreground">
              {value.name}
            </p>
            <p className="text-body5-normal text-muted-foreground">
              {intl.formatNumber(value.size / 1024, {
                style: 'unit',
                unit: 'kilobyte',
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          {loading ? (
            <Loader className="h-5 w-5 text-muted-foreground" />
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 rounded-full"
              disabled={disabled}
              aria-label={intl.formatMessage({
                id: 'upload.remove',
                defaultMessage: 'Remove the file',
              })}
              onClick={() => {
                setDropError(undefined)
                onChange(null)
              }}
            >
              <Icon as={X} className="h-4 w-4" />
            </Button>
          )}
        </div>
      ) : null}
    </div>
  )
}
