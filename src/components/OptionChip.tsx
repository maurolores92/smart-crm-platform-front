import Chip, { type ChipProps } from '@mui/material/Chip'

/** Etiqueta con el color de una etapa, un estado o una prioridad. */
const OptionChip = ({ option }: { option: { label: string; color: ChipProps['color'] } }) => (
  <Chip size='small' variant='outlined' color={option.color} label={option.label} />
)

export default OptionChip
