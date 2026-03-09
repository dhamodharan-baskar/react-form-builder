import { TextField } from '@mui/material'
import type { TextFieldProps } from '@mui/material'

export default function TextArea(props: TextFieldProps) {
  return <TextField {...props} multiline minRows={3} />
}
