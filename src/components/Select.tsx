import { FormControl, InputLabel, MenuItem, Select as MuiSelect } from '@mui/material'
import type { SelectChangeEvent } from '@mui/material/Select'

export default function Select({
  label,
  value,
  options,
  onChange
}: {
  label: string
  value: string
  options: string[]
  onChange: (event: SelectChangeEvent) => void
}) {
  return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      <MuiSelect value={value} label={label} onChange={onChange}>
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  )
}
