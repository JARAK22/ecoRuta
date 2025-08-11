/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
// esto se para importa el controlador de usuarios
const UsuariosController = () => import('#controllers/usuarios_controller')

router.on('/').render('pages/home')

router.post('/prueba', async () => {
  return {
    mensaje: 'POST funcionando'
  }
})


router.group(() => {
  router.get('/usuarios', [UsuariosController, 'index'])
  router.post('/usuarios', [UsuariosController, 'store'])
  router.get('/usuarios/:id', [UsuariosController, 'show'])
  router.put('/usuarios/:id', [UsuariosController, 'update'])
  router.delete('/usuarios/:id', [UsuariosController, 'destroy'])
}).prefix('/api')
