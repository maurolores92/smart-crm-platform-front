import { z } from 'zod'

/** Mismas reglas que la API, para avisar antes de enviar. */
export const requiredText = (message: string, max = 255) =>
  z.string().trim().min(1, message).max(max, `Usá ${max} caracteres como máximo`)

export const email = z.string().trim().pipe(z.email('Ingresá un email válido'))

export const phone = z.string().trim().max(50, 'Usá 50 caracteres como máximo')

export const newPassword = z.string().min(6, 'Usá al menos 6 caracteres').max(20, 'Usá 20 caracteres como máximo')
