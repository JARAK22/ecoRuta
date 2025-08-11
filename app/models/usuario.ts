import { DateTime } from 'luxon'
import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import Ruta from './ruta.js'
import LogroUsuario from './logro_usuario.js'
import Ranking from './ranking.js'

export default class Usuario extends BaseModel {
  @column({ isPrimary: true })
  declare id_usuario: number

  @column()
  declare nombre: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare proveedor_autenticacion: string

  @column()
  declare nivel_actividad: string

  @column.dateTime()
  declare fecha_registro: DateTime

  @hasMany(() => Ruta, { foreignKey: 'id_usuario' })
  declare rutas: HasMany<typeof Ruta>

  @hasMany(() => LogroUsuario, { foreignKey: 'id_usuario' })
  declare logros: HasMany<typeof LogroUsuario>

  @hasOne(() => Ranking, { foreignKey: 'id_usuario' })
  declare ranking: HasOne<typeof Ranking>
}