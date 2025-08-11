import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import LogroUsuario from './logro_usuario.js'

export default class Recompensa extends BaseModel {
  @column({ isPrimary: true })
  declare id_recompensa: number

  @column()
  declare nombre_recompensa: string

  @column()
  declare descripcion: string

  @column()
  declare puntos_necesarios: number

  @column()
  declare tipo: string

  @hasMany(() => LogroUsuario, { foreignKey: 'id_recompensa' })
  declare logros: HasMany<typeof LogroUsuario>
}