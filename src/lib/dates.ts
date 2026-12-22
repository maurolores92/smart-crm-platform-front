const DATE = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', year: 'numeric' })
const DATE_TIME = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
})
const MONTH = new Intl.DateTimeFormat('es-AR', { month: 'short' })

export const formatDate = (value: string) => DATE.format(new Date(value))
export const formatDateTime = (value: string) => DATE_TIME.format(new Date(value))
export const formatMonth = (date: Date) => MONTH.format(date)

/** Los vencimientos son días sin hora: se toma el día guardado y no el del huso horario local. */
export const getDay = (value: string) => value.slice(0, 10)

export const formatDay = (value: string) => {
  const [year, month, day] = getDay(value).split('-').map(Number)

  return DATE.format(new Date(year, month - 1, day))
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Día local con el formato de los vencimientos. */
export const toDay = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const greetingFor = (date: Date) => {
  const hour = date.getHours()
  if (hour < 12) return 'Buenos días'

  return hour < 19 ? 'Buenas tardes' : 'Buenas noches'
}
