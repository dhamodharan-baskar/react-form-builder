import { FormControl, InputLabel, MenuItem, Select as MuiSelect } from '@mui/material'
import type { SelectChangeEvent } from '@mui/material/Select'

export default function MultiSelect({
  label,
  value,
  options,
  onChange
}: {
  label: string
  value: string[]
  options: string[]
  onChange: (event: SelectChangeEvent<string[]>) => void
}) {
  return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      <MuiSelect
        multiple
        value={value}
        label={label}
        onChange={onChange}
        renderValue={(selected) => selected.join(', ')}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  )
}
