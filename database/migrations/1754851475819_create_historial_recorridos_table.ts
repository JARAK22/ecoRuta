import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'historial_recorridos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_historial')
      table.integer('id_ruta').unsigned().references('id_ruta').inTable('rutas').onDelete('CASCADE')
      table.date('fecha_recorrido').notNullable()
      table.decimal('emisiones_co2_ahorradas', 6, 3).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}