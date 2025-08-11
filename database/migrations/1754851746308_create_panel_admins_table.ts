import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'panel_admins'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_admin')
      table.string('nombre', 50).notNullable()
      table.string('email', 100).notNullable().unique()
      table.string('password', 180).notNullable()
      table.enum('rol', ['superadmin', 'moderador']).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}