import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'rankings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_ranking')
      table.integer('id_usuario').unsigned().unique().references('id_usuario').inTable('usuarios').onDelete('CASCADE')
      table.integer('puntos_totales').defaultTo(0)
      table.integer('posicion')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}