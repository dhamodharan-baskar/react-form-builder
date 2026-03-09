import { Stack, Typography } from '@mui/material'
import Input from '../components/Input.tsx'
import InputNumber from '../components/InputNumber.tsx'
import TextArea from '../components/TextArea.tsx'
import Radio from '../components/Radio.tsx'
import CheckBox from '../components/CheckBox.tsx'
import Select from '../components/Select.tsx'
import MultiSelect from '../components/MultiSelect.tsx'

export default function FormBuilder() {
  const formObj = {
  "title": "Title",
  "subtitle": "Subtitle",
  "fields": [
    {
      "id": "field-1773074478605-q7rs2s3q",
      "label": "test-1",
      "type": "textArea",
      "domId": "test-1",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074492205-wlbhkrvb",
      "label": "test-1",
      "type": "input",
      "domId": "test-1",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074510855-hxt7cyro",
      "label": "test-3",
      "type": "number",
      "domId": "test-3",
      "regex": "test-3",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074529940-lr04c2en",
      "label": "test-4",
      "type": "radioButton",
      "domId": "test-4",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074547605-nh1ah7hh",
      "label": "test-5",
      "type": "checkBox",
      "domId": "test-5",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074568071-gdzjvsez",
      "label": "test-6",
      "type": "multiInput",
      "domId": "test-6",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074586688-4oegblt1",
      "label": "test-7",
      "type": "select",
      "domId": "test-7",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    },
    {
      "id": "field-1773074600754-sdx8htr0",
      "label": "test-8",
      "type": "multiSelect",
      "domId": "test-1",
      "regex": "test-1",
      "validation": true,
      "isMandatory": true
    }
  ]
}

  const renderField = (field) => {
    switch (field.type) {
      case 'input':
        return <Input label={field.label} fullWidth />
      case 'textArea':
        return <TextArea label={field.label} fullWidth />
      case 'number':
        return <InputNumber label={field.label} fullWidth />
      case 'radioButton':
        return (
          <Radio label={field.label} value="" options={['Option 1', 'Option 2']} onChange={() => {}} />
        )
      case 'checkBox':
        return <CheckBox label={field.label} checked={false} onChange={() => {}} />
      case 'multiInput':
        return <TextArea label={field.label} fullWidth />
      case 'select':
        return <Select label={field.label} value="" options={['Option 1', 'Option 2']} onChange={() => {}} />
      case 'multiSelect':
        return (
          <MultiSelect
            label={field.label}
            value={[]}
            options={['Option 1', 'Option 2']}
            onChange={() => {}}
          />
        )
      default:
        return null
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4">{formObj.title}</Typography>
      <Typography variant="h4">{formObj.subtitle}</Typography>
      <Stack spacing={2}>
        {formObj.fields.map((field) => (
          <div key={field.id}>{renderField(field)}</div>
        ))}
      </Stack>
    </Stack>
  )
}
