import { FormControl, FormControlLabel, FormLabel, Radio as MuiRadio, RadioGroup } from '@mui/material'

export default function Radio({
  label,
  value,
  options,
  onChange
}: {
  label: string
  value: string
  options: string[]
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <RadioGroup value={value} onChange={onChange}>
        {options.map((option) => (
          <FormControlLabel key={option} value={option} control={<MuiRadio />} label={option} />
        ))}
      </RadioGroup>
    </FormControl>
  )
}
