import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Reporte from './reporte.js'

export default class PanelAdmin extends BaseModel {
  @column({ isPrimary: true })
  declare id_admin: number

  @column()
  declare nombre: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare rol: string

  @hasMany(() => Reporte, { foreignKey: 'id_admin' })
  declare reportes: HasMany<typeof Reporte>
}