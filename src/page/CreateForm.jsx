import { Paper, Stack, Typography, Button } from '@mui/material'
import { useState } from 'react'
import { useFormStore } from '../slices/formSlice.js'
import { formatNow } from '../utils/date.js'
import FieldDetails from '../components/FieldDetails.jsx'

export default function CreateForm() {
  const { formBuilder, setFormName, addField } = useFormStore()
  const [isAddingField, setIsAddingField] = useState(false)

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Create Form</Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        <Paper elevation={0} className="card" sx={{ flex: 1 }}>
          <Stack spacing={2}>
            <Typography variant="h6">Form Builder</Typography>
            <Typography variant="body1">
              Form name: <strong>{formBuilder.form.name || 'Untitled Form'}</strong>
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                onClick={() => setFormName(`Form created ${formatNow()}`)}
              >
                Generate Form Name
              </Button>
              <Button
                variant="outlined"
                onClick={() => setIsAddingField(true)}
                disabled={isAddingField}
              >
                Add Field
              </Button>
            </Stack>
            {isAddingField ? (
              <FieldDetails
                onCancel={() => setIsAddingField(false)}
                onSubmit={(field) => {
                  addField(field)
                  setIsAddingField(false)
                }}
              />
            ) : null}
          </Stack>
        </Paper>
        <Paper elevation={0} className="card" sx={{ flex: 1 }}>
          <Stack spacing={2}>
            <Typography variant="h6">Form JSON</Typography>
            <pre className="json-block">{JSON.stringify(formBuilder.form, null, 2)}</pre>
          </Stack>
        </Paper>
      </Stack>
    </Stack>
  )
}
