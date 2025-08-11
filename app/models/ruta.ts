import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Usuario from './usuario.js'
import HistorialRecorrido from './historial_recorrido.js'

export default class Ruta extends BaseModel {
  @column({ isPrimary: true })
  declare id_ruta: number

  @column()
  declare id_usuario: number

  @column()
  declare origen: string

  @column()
  declare destino: string

  @column()
  declare medio_transporte: string

  @column.dateTime()
  declare fecha_registro: DateTime

  @column()
  declare distancia_km: number

  @column()
  declare tiempo_estimado_min: number

  @belongsTo(() => Usuario, { foreignKey: 'id_usuario' })
  declare usuario: BelongsTo<typeof Usuario>

  @hasMany(() => HistorialRecorrido, { foreignKey: 'id_ruta' })
  declare historial: HasMany<typeof HistorialRecorrido>
}