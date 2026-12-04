import { EMAIL, LINKEDIN_URL } from '../content'
import { navigationFor, routeFor } from '../routes/registry.mjs'
export function SiteFooter({route,text,buildYear}){
 return <footer className="site-footer"><div className="section-inner">
  <nav aria-label={text.nav.primaryNavigation}>{navigationFor(route).map(item=><a key={item.id} href={item.href} aria-current={item.current?'page':undefined}>{item.id==='home'?text.nav.homeLabel:text.nav[item.id]}</a>)}</nav>
  <div className="footer-contact"><a href={'mailto:'+EMAIL}>{EMAIL}</a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a></div>
  <div className="footer-meta"><a className="footer-privacy" aria-current={route.layout==='privacy'?'page':undefined} href={routeFor(route.language,'privacy').path}>{route.language==='pl'?'Prywatność':'Privacy'}</a><span>© {buildYear} {text.contact.copyright}</span><span>{text.contact.location}</span></div>
 </div></footer>
}
