import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'usuarios'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_usuario')
      table.string('nombre', 50).notNullable()
      table.string('apellido', 50).notNullable()
      table.string('email', 100).notNullable().unique()
      table.string('password', 180).notNullable()
      table.enum('proveedor_autenticacion', ['email', 'google', 'github']).defaultTo('email')
      table.enum('nivel_actividad', ['principiante', 'intermedio', 'avanzado']).defaultTo('principiante')
      table.timestamp('fecha_registro', { useTz: true }).defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}