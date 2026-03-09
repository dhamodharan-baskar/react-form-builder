import { FormControl, InputLabel, TextField } from '@mui/material'

export default function Input(props: any) {
  return (
    <FormControl fullWidth>
      <InputLabel>{props?.label}</InputLabel>
      <TextField {...props} />
    </FormControl>)
    
}