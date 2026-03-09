import { TextField } from '@mui/material'
import type { TextFieldProps } from '@mui/material'

export default function InputNumber(props: TextFieldProps) {
  return <TextField {...props} type="number" />
}
