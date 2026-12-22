import MenuItem from '@mui/material/MenuItem'
import type { ComponentProps } from 'react'
import type { FieldValues } from 'react-hook-form'
import FormField from './FormField'

type Props<T extends FieldValues> = ComponentProps<typeof FormField<T>> & {
  options: { value: string | number; label: string }[]
  /** Texto de la opción vacía; sin él, elegir es obligatorio. */
  emptyLabel?: string
}

const SelectField = <T extends FieldValues>({ options, emptyLabel, ...props }: Props<T>) => (
  <FormField {...props} select slotProps={{ select: { displayEmpty: true } }}>
    {emptyLabel && <MenuItem value=''>{emptyLabel}</MenuItem>}
    {options.map(({ value, label }) => (
      <MenuItem key={value} value={String(value)}>
        {label}
      </MenuItem>
    ))}
  </FormField>
)

export default SelectField
