import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Usuario from './usuario.js'

export default class Ranking extends BaseModel {
  @column({ isPrimary: true })
  declare id_ranking: number

  @column()
  declare id_usuario: number

  @column()
  declare puntos_totales: number

  @column()
  declare posicion: number

  @belongsTo(() => Usuario, { foreignKey: 'id_usuario' })
  declare usuario: BelongsTo<typeof Usuario>
}
