import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'recompensas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_recompensa')
      table.string('nombre_recompensa', 100).notNullable()
      table.text('descripcion')
      table.integer('puntos_necesarios').notNullable()
      table.string('tipo', 50).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}