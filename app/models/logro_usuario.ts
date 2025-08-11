import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Usuario from './usuario.js'
import Recompensa from './recompensa.js'
import { DateTime } from 'luxon'

export default class LogroUsuario extends BaseModel {
  @column({ isPrimary: true })
  declare id_logro_usuario: number

  @column()
  declare id_usuario: number

  @column()
  declare id_recompensa: number

  @column.date()
  declare fecha_otorgado: DateTime

  @belongsTo(() => Usuario, { foreignKey: 'id_usuario' })
  declare usuario: BelongsTo<typeof Usuario>

  @belongsTo(() => Recompensa, { foreignKey: 'id_recompensa' })
  declare recompensa: BelongsTo<typeof Recompensa>
}