import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
export function render(route,buildYear,articleHtml) {
  return renderToString(<StrictMode><App route={route} buildYear={buildYear} articleHtml={articleHtml}/></StrictMode>)
}
