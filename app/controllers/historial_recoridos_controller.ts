import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import HistorialRecorrido from 'App/Models/HistorialRecorrido'

export default class HistorialRecorridosController {
  public async index({}: HttpContextContract) {
    return await HistorialRecorrido.query().preload('ruta')
  }

  public async show({ params }: HttpContextContract) {
    const historial = await HistorialRecorrido.findOrFail(params.id)
    await historial.load('ruta')
    return historial
  }

  public async store({ request }: HttpContextContract) {
    const data = request.only([
      'id_ruta',
      'fecha_recorrido',
      'emisiones_co2_ahorradas',
    ])
    const historial = await HistorialRecorrido.create(data)
    return historial
  }

  public async update({ params, request }: HttpContextContract) {
    const historial = await HistorialRecorrido.findOrFail(params.id)
    const data = request.only([
      'id_ruta',
      'fecha_recorrido',
      'emisiones_co2_ahorradas',
    ])
    historial.merge(data)
    await historial.save()
    return historial
  }

  public async destroy({ params }: HttpContextContract) {
    const historial = await HistorialRecorrido.findOrFail(params.id)
    await historial.delete()
    return { message: 'Historial de recorrido eliminado correctamente' }
  }
}
