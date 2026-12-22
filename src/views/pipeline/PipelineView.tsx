import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type KeyboardCoordinateGetter
} from '@dnd-kit/core'
import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import toast from 'react-hot-toast'
import PageHeader from 'src/components/PageHeader'
import QueryError from 'src/components/QueryError'
import { findOption, LEAD_STATUSES } from 'src/lib/labels'
import { allLeadsQuery } from 'src/queries'
import { leadsApi } from 'src/services/api'
import { getErrorMessage } from 'src/services/http'
import type { Lead, LeadStatus } from 'src/types'
import LeadDialog from '../leads/LeadDialog'
import LeadDrawer from '../leads/LeadDrawer'
import LeadCard from './LeadCard'
import PipelineColumn, { COLUMN_GAP } from './PipelineColumn'

/** Con el teclado, cada flecha pasa a la columna de al lado. */
const moveByColumn: KeyboardCoordinateGetter = (event, { currentCoordinates, context }) => {
  const [column] = context.droppableRects.values()
  const step = column.width + COLUMN_GAP
  if (event.code === 'ArrowRight') return { ...currentCoordinates, x: currentCoordinates.x + step }
  if (event.code === 'ArrowLeft') return { ...currentCoordinates, x: currentCoordinates.x - step }
}

const INSTRUCTIONS = {
  draggable:
    'Presioná espacio para levantar la tarjeta, las flechas izquierda y derecha para cambiar de etapa, espacio para soltarla o escape para cancelar.'
}

const describe = (lead: Lead | undefined, status?: string | number) =>
  `${lead?.name ?? 'Lead'}${status ? `: ${findOption(LEAD_STATUSES, String(status)).label}` : ''}`

const PipelineView = () => {
  const queryClient = useQueryClient()
  const { data: leads, error, refetch } = useQuery(allLeadsQuery)
  const [draggedId, setDraggedId] = useState<number | null>(null)
  const [dialog, setDialog] = useState<{ type: 'view' | 'edit'; lead: Lead } | null>(null)
  const sensors = useSensors(
    // Mover unos píxeles antes de arrastrar deja que un clic abra la ficha.
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    // Enter queda libre para abrir la ficha.
    useSensor(KeyboardSensor, {
      coordinateGetter: moveByColumn,
      keyboardCodes: { start: ['Space'], cancel: ['Escape'], end: ['Space'] }
    })
  )

  const move = useMutation({
    mutationFn: ({ id, status }: { id: number; status: LeadStatus }) => leadsApi.update(id, { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: allLeadsQuery.queryKey })
      const previous = queryClient.getQueryData(allLeadsQuery.queryKey)
      queryClient.setQueryData(allLeadsQuery.queryKey, current =>
        current?.map(lead => (lead.id === id ? { ...lead, status } : lead))
      )

      return { previous }
    },
    onError: (moveError, _input, context) => {
      queryClient.setQueryData(allLeadsQuery.queryKey, context?.previous)
      toast.error(getErrorMessage(moveError, 'No se pudo cambiar la etapa'))
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['leads'] })
  })

  const findLead = (id: string | number | null) => leads?.find(lead => lead.id === id)

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setDraggedId(null)
    const lead = findLead(active.id)
    if (lead && over && lead.status !== over.id) move.mutate({ id: lead.id, status: over.id as LeadStatus })
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => `Levantaste ${describe(findLead(active.id))}`,
    onDragOver: ({ active, over }) => describe(findLead(active.id), over?.id),
    onDragEnd: ({ active, over }) => `Soltaste ${describe(findLead(active.id), over?.id)}`,
    onDragCancel: ({ active }) => `Cancelaste el movimiento de ${describe(findLead(active.id))}`
  }

  if (error) return <QueryError error={error} onRetry={refetch} />

  const draggedLead = findLead(draggedId)

  return (
    <>
      <PageHeader title='Pipeline' subtitle='Arrastrá cada tarjeta a la etapa en la que está la oportunidad.' />
      {leads ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          accessibility={{ announcements, screenReaderInstructions: INSTRUCTIONS }}
          onDragStart={({ active }) => setDraggedId(Number(active.id))}
          onDragCancel={() => setDraggedId(null)}
          onDragEnd={handleDragEnd}
        >
          <Box sx={{ pb: 3, display: 'flex', gap: `${COLUMN_GAP}px`, overflowX: 'auto', scrollbarWidth: 'thin' }}>
            {LEAD_STATUSES.map(({ value, label, color }) => (
              <PipelineColumn
                key={value}
                id={value}
                title={label}
                color={color}
                leads={leads.filter(({ status }) => status === value)}
                onOpen={lead => setDialog({ type: 'view', lead })}
              />
            ))}
          </Box>
          <DragOverlay dropAnimation={null}>{draggedLead && <LeadCard lead={draggedLead} raised />}</DragOverlay>
        </DndContext>
      ) : (
        <Skeleton variant='rounded' height={420} aria-label='Cargando el pipeline' />
      )}

      {dialog?.type === 'view' && (
        <LeadDrawer
          lead={dialog.lead}
          onEdit={() => setDialog({ type: 'edit', lead: dialog.lead })}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.type === 'edit' && <LeadDialog lead={dialog.lead} onClose={() => setDialog(null)} />}
    </>
  )
}

export default PipelineView
