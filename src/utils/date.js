import moment from 'moment'

export function formatNow() {
  return moment().format('MMM D, YYYY h:mm A')
}
