import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'reportes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_reporte')
      table.integer('id_admin').unsigned().references('id_admin').inTable('panel_admins').onDelete('CASCADE')
      table.enum('tipo_reporte', ['PDF', 'Excel']).notNullable()
      table.timestamp('fecha_generacion', { useTz: true }).defaultTo(this.now())
      table.text('ruta_archivo').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}