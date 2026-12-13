import express from 'express'
import { createCollectionInvitationRoutes } from './collectionInvitations.js'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createAccountDeletionRoute } from './account/route.js'
import { accountDeletionErrorHandler } from './account/errors.js'
import { createRecipeUrlIngredientsRoute } from './recipe-url-ingredients/route.js'
import { recipeUrlIngredientsErrorHandler } from './recipe-url-ingredients/errors.js'
import { createShareRoutes } from './shareRoutes.js'

const getPublicPaths = () => {
  const currentFile = fileURLToPath(import.meta.url)
  const currentDir = path.dirname(currentFile)
  const isBuiltServer = currentDir.endsWith(path.join('server', 'dist'))

  if (isBuiltServer) {
    return {
      distPath: path.resolve(currentDir, '../../dist'),
      publicPath: path.resolve(currentDir, '../../public'),
    }
  }

  return {
    distPath: path.resolve(currentDir, '../dist'),
    publicPath: path.resolve(currentDir, '../public'),
  }
}

export const createApp = () => {
  const app = express()
  const { distPath, publicPath } = getPublicPaths()

  // JSON body parser for API routes
  app.use(express.json())

  const association = JSON.parse(
    readFileSync(path.join(publicPath, '.well-known/apple-app-site-association'), 'utf8'),
  )
  // Switch the universal link and the invitation page together. Preserve the
  // original app's existing routes and never advertise two handlers for /join.
  if (process.env.CHOMP_COLLECTION_APP === 'production') {
    const details: { appID: string; paths: string[] }[] = association.applinks.details
    const original = details.find(entry => entry.appID === 'K8MV5DQ32C.com.ethangrebmeier.chomp')
    if (!original) throw new Error('Missing original Chomp app association')
    for (const entry of details) entry.paths = entry.paths.filter(route => route !== '/join/*')
    original.paths.push('/join/*')
    association.applinks.details = details.filter(entry => entry.paths.length > 0)
  }
  app.get('/.well-known/apple-app-site-association', (_req, res) => {
    res.json(association)
  })
  app.use(createCollectionInvitationRoutes())

  app.use(express.static(distPath, { extensions: ['html'] }))
  app.use('/.well-known', express.static(path.join(publicPath, '.well-known')))

  app.use(createShareRoutes())

  // Recipe URL ingredients API
  app.post('/api/recipes/ingredients-from-url', ...createRecipeUrlIngredientsRoute())

  // Account deletion API
  app.delete('/api/account', ...createAccountDeletionRoute())

  // Error handler for account API (must be after routes)
  app.use('/api/account', accountDeletionErrorHandler)

  // Error handler for recipe URL ingredients API (must be after routes)
  app.use('/api/recipes', recipeUrlIngredientsErrorHandler)

  app.get(/.*/, (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })

  return app
}
