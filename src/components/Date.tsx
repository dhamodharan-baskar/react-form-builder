import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'

export default function Date({
  label,
  value,
  onChange
}: {
  label: string
  value: any
  onChange: (value: any) => void
}) {
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <DatePicker label={label} value={value} onChange={onChange} />
    </LocalizationProvider>
  )
}
