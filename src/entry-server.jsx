import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
export function render(language,buildYear) {
  return renderToString(<StrictMode><App language={language} buildYear={buildYear}/></StrictMode>)
}
