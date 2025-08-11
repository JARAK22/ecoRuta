import type { HttpContext } from '@adonisjs/core/http'
import Usuario from '#models/usuario'
import { DateTime } from 'luxon'

export default class UsuariosController {
  // muestra todos los usuarios
  public async index({ response }: HttpContext) {
    const usuarios = await Usuario.all()
    return response.ok(usuarios)
  }

  // crea un nuevo usario
  public async store({ request, response }: HttpContext) {
    const data = request.only([
      'nombre',
      'apellido',
      'email',
      'password',
      'proveedor_autenticacion',
      'nivel_actividad',
    ])

    const usuario = await Usuario.create({
      ...data,
      fecha_registro: DateTime.now(),
    })

    return response.created(usuario)
  }

  // muestra un usuario por id
  public async show({ params, response }: HttpContext) {
    const usuario = await Usuario.find(params.id)
    if (!usuario) {
      return response.notFound({ message: 'Usuario no encontrado' })
    }
    return response.ok(usuario)
  }
  // actualiza un usuario por id
  public async update({ params, request, response }: HttpContext) {
    const usuario = await Usuario.find(params.id)
    if (!usuario) {
      return response.notFound({ message: 'Usuario no encontrado' })
    }

    const data = request.only([
      'nombre',
      'apellido',
      'email',
      'proveedor_autenticacion',
      'nivel_actividad',
    ])

    usuario.merge(data)
    await usuario.save()

    return response.ok(usuario)
  }
  
  // elimina un usuario por id
  public async destroy({ params, response }: HttpContext) {
    const usuario = await Usuario.find(params.id)
    if (!usuario) {
      return response.notFound({ message: 'Usuario no encontrado' })
    }

    await usuario.delete()
    return response.ok({ message: 'Usuario eliminado correctamente' })
  }
}
