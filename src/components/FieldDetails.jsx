import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material'
import { useMemo, useState } from 'react'

const TYPE_OPTIONS = [
  'input',
  'textArea',
  'number',
  'radioButton',
  'checkBox',
  'multiInput',
  'select',
  'multiSelect'
]

const YES_NO = ['yes', 'no']

export default function FieldDetails({ onCancel, onSubmit }) {
  const [values, setValues] = useState({
    label: '',
    type: '',
    domId: '',
    regex: '',
    validation: '',
    isMandatory: ''
  })

  const [touched, setTouched] = useState(false)

  const isComplete = useMemo(() => {
    return Object.values(values).every((value) => value.trim() !== '')
  }, [values])

  const handleChange = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setTouched(true)
    if (!isComplete) return

    onSubmit({
      label: values.label.trim(),
      type: values.type,
      domId: values.domId.trim(),
      regex: values.regex.trim(),
      validation: values.validation === 'yes',
      isMandatory: values.isMandatory === 'yes'
    })
  }

  return (
    <form onSubmit={handleSubmit} className="field-form">
      <Stack spacing={2}>
        <Typography variant="h6">Field Details</Typography>
        <TextField
          label="Label"
          value={values.label}
          onChange={handleChange('label')}
          error={touched && values.label.trim() === ''}
          helperText={touched && values.label.trim() === '' ? 'Label is required' : ' '}
          fullWidth
        />
        <FormControl fullWidth error={touched && values.type.trim() === ''}>
          <InputLabel>Type</InputLabel>
          <Select value={values.type} label="Type" onChange={handleChange('type')}>
            {TYPE_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="domId"
          value={values.domId}
          onChange={handleChange('domId')}
          error={touched && values.domId.trim() === ''}
          helperText={touched && values.domId.trim() === '' ? 'domId is required' : ' '}
          fullWidth
        />
        <TextField
          label="regex"
          value={values.regex}
          onChange={handleChange('regex')}
          error={touched && values.regex.trim() === ''}
          helperText={touched && values.regex.trim() === '' ? 'regex is required' : ' '}
          fullWidth
        />
        <FormControl fullWidth error={touched && values.validation.trim() === ''}>
          <InputLabel>validation</InputLabel>
          <Select
            value={values.validation}
            label="validation"
            onChange={handleChange('validation')}
          >
            {YES_NO.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth error={touched && values.isMandatory.trim() === ''}>
          <InputLabel>isMandatory</InputLabel>
          <Select
            value={values.isMandatory}
            label="isMandatory"
            onChange={handleChange('isMandatory')}
          >
            {YES_NO.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button variant="text" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="contained" type="submit" disabled={!isComplete}>
            Add Field
          </Button>
        </Stack>
      </Stack>
    </form>
  )
}
