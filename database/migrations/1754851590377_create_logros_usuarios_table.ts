import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'logros_usuarios'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_logro_usuario')
      table.integer('id_usuario').unsigned().references('id_usuario').inTable('usuarios').onDelete('CASCADE')
      table.integer('id_recompensa').unsigned().references('id_recompensa').inTable('recompensas').onDelete('CASCADE')
      table.date('fecha_otorgado').defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}