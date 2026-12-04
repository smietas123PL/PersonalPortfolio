import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
export function render(route,buildYear) {
  return renderToString(<StrictMode><App route={route} buildYear={buildYear}/></StrictMode>)
}
