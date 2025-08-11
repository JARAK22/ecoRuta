import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'rutas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_ruta')
      table.integer('id_usuario').unsigned().references('id_usuario').inTable('usuarios').onDelete('CASCADE')
      table.text('origen').notNullable()
      table.text('destino').notNullable()
      table.enum('medio_transporte', ['bicicleta', 'caminata', 'transporte_publico']).notNullable()
      table.timestamp('fecha_registro', { useTz: true }).defaultTo(this.now())
      table.decimal('distancia_km', 5, 2).notNullable()
      table.integer('tiempo_estimado_min').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}