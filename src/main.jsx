import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { routeForPath } from './routes/registry.mjs'
import './styles.css'

const route=routeForPath(window.location.pathname)
if(!route)throw Error('Unknown client route')

const root = document.getElementById('root')
const buildYear = Number(root.dataset.buildYear) || new Date().getFullYear()
const articleHtml=route.layout==='article'?root.querySelector('.article-body')?.innerHTML:undefined
const app = <StrictMode><App route={route} buildYear={buildYear} articleHtml={articleHtml} /></StrictMode>
if (root.dataset.prerendered === 'true') hydrateRoot(root, app, {onRecoverableError(error){console.error('PB4 hydration error',error)}})
else createRoot(root).render(app)
