import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import PanelAdmin from './panel_admin.js'

export default class Reporte extends BaseModel {
  @column({ isPrimary: true })
  declare id_reporte: number

  @column()
  declare id_admin: number

  @column()
  declare tipo_reporte: string

  @column.dateTime()
  declare fecha_generacion: DateTime

  @column()
  declare ruta_archivo: string

  @belongsTo(() => PanelAdmin, { foreignKey: 'id_admin' })
  declare admin: BelongsTo<typeof PanelAdmin>
}