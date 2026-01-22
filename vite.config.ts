import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import fs from 'fs'

const DATA_FILE = path.resolve(__dirname, './src/data/database.json')

function databaseApiPlugin(): Plugin {
  return {
    name: 'database-api',
    configureServer(server) {
      server.middlewares.use('/api/database', (req, res) => {
        if (req.method === 'GET') {
          try {
            if (fs.existsSync(DATA_FILE)) {
              const data = fs.readFileSync(DATA_FILE, 'utf-8')
              res.setHeader('Content-Type', 'application/json')
              res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate')
              res.setHeader('Pragma', 'no-cache')
              res.end(data)
            } else {
              res.statusCode = 404
              res.end(JSON.stringify({ error: 'No saved database' }))
            }
          } catch (e) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: String(e) }))
          }
        } else if (req.method === 'POST') {
          let body = ''
          req.on('data', chunk => { body += chunk })
          req.on('end', () => {
            try {
              // Validate JSON
              JSON.parse(body)
              fs.writeFileSync(DATA_FILE, body, 'utf-8')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: true }))
            } catch (e) {
              res.statusCode = 500
              res.end(JSON.stringify({ error: String(e) }))
            }
          })
        } else if (req.method === 'DELETE') {
          try {
            if (fs.existsSync(DATA_FILE)) {
              fs.unlinkSync(DATA_FILE)
            }
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true }))
          } catch (e) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: String(e) }))
          }
        } else {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), databaseApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
