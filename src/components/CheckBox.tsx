import { Checkbox as MuiCheckbox, FormControlLabel } from '@mui/material'

export default function CheckBox({
  label,
  checked,
  onChange
}: {
  label: string
  checked: boolean
  onChange: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void
}) {
  return <FormControlLabel control={<MuiCheckbox checked={checked} onChange={onChange} />} label={label} />
}
