import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Ruta from './ruta.js'
import { DateTime } from 'luxon'

export default class HistorialRecorrido extends BaseModel {
  @column({ isPrimary: true })
  declare id_historial: number

  @column()
  declare id_ruta: number

  @column.date()
  declare fecha_recorrido: DateTime

  @column()
  declare emisiones_co2_ahorradas: number

  @belongsTo(() => Ruta, { foreignKey: 'id_ruta' })
  declare ruta: BelongsTo<typeof Ruta>
}