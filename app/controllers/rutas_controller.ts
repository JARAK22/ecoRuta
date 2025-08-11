import type { HttpContext } from '@adonisjs/core/http'
import Ruta from '#models/ruta'

export default class RutasController {
  public async index({}: HttpContext) {
    return await Ruta.query().preload('usuario').preload('historial')
  }

  public async show({ params }: HttpContext) {
    const ruta = await Ruta.findOrFail(params.id)
    await ruta.load('usuario')
    await ruta.load('historial')
    return ruta
  }

  public async store({ request }: HttpContext) {
    const data = request.only([
      'id_usuario',
      'origen',
      'destino',
      'medio_transporte',
      'fecha_registro',
      'distancia_km',
      'tiempo_estimado_min',
    ])
    const ruta = await Ruta.create(data)
    return ruta
  }

  public async update({ params, request }: HttpContext) {
    const ruta = await Ruta.findOrFail(params.id)
    const data = request.only([
      'id_usuario',
      'origen',
      'destino',
      'medio_transporte',
      'fecha_registro',
      'distancia_km',
      'tiempo_estimado_min',
    ])
    ruta.merge(data)
    await ruta.save()
    return ruta
  }

  public async destroy({ params }: HttpContext) {
    const ruta = await Ruta.findOrFail(params.id)
    await ruta.delete()
    return { message: 'Ruta eliminada correctamente' }
  }
}
