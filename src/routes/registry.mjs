import { articles } from '../generated/articles.mjs'
import { articleRoutes } from './insights.mjs'
export const canonicalOrigin='https://gregcieslik.pl'
export const languages=Object.freeze(['pl','en'])
export const gateway=Object.freeze({id:'gateway',path:'/',file:'index.html',layout:'gateway'})
export const staticRoutes=Object.freeze([
  {
    "id": "home-pl",
    "language": "pl",
    "path": "/pl/",
    "file": "pl/index.html",
    "partner": "home-en",
    "layout": "home",
    "title": "Wartość biznesowa i technologia",
    "description": "Managing IT Director z ponad 17-letnim doświadczeniem, łączący strategię, przywództwo i technologię z wartością biznesową."
  },
  {
    "id": "home-en",
    "language": "en",
    "path": "/en/",
    "file": "en/index.html",
    "partner": "home-pl",
    "layout": "home",
    "title": "Business Value & Technology",
    "description": "Managing IT Director with 17+ years of experience, connecting strategy, leadership and technology with business value."
  },
  {
    "id": "about-pl",
    "language": "pl",
    "path": "/pl/o-mnie/",
    "file": "pl/o-mnie/index.html",
    "partner": "about-en",
    "layout": "about",
    "title": "O mnie",
    "description": "Profil zawodowy, przywództwo globalnej organizacji IT, doświadczenie, Executive MBA i wybrane kwalifikacje Grzegorza Cieślika."
  },
  {
    "id": "about-en",
    "language": "en",
    "path": "/en/about/",
    "file": "en/about/index.html",
    "partner": "about-pl",
    "layout": "about",
    "title": "About",
    "description": "Executive profile, global IT leadership, experience, Executive MBA and selected credentials of Grzegorz Cieślik."
  },
  {
    "id": "expertise-pl",
    "language": "pl",
    "path": "/pl/kompetencje/",
    "file": "pl/kompetencje/index.html",
    "partner": "expertise-en",
    "layout": "expertise",
    "title": "Kompetencje",
    "description": "Sześć filarów łączących strategię, technologię, przywództwo i realizację wartości biznesowej."
  },
  {
    "id": "expertise-en",
    "language": "en",
    "path": "/en/expertise/",
    "file": "en/expertise/index.html",
    "partner": "expertise-pl",
    "layout": "expertise",
    "title": "Expertise",
    "description": "Six pillars connecting business strategy, technology, leadership and value delivery."
  },
  {
    "id": "contact-pl",
    "language": "pl",
    "path": "/pl/kontakt/",
    "file": "pl/kontakt/index.html",
    "partner": "contact-en",
    "layout": "contact",
    "title": "Kontakt",
    "description": "Kontakt z Grzegorzem Cieślikiem w sprawach strategii, przywództwa, transformacji i technologii — e-mail oraz LinkedIn."
  },
  {
    "id": "contact-en",
    "language": "en",
    "path": "/en/contact/",
    "file": "en/contact/index.html",
    "partner": "contact-pl",
    "layout": "contact",
    "title": "Contact",
    "description": "Connect with Grzegorz Cieślik about strategy, leadership, transformation and technology — email and LinkedIn."
  },
  {
    "id": "approach-pl",
    "language": "pl",
    "path": "/pl/moje-podejscie/",
    "file": "pl/moje-podejscie/index.html",
    "partner": "approach-en",
    "layout": "approach",
    "title": "Moje podejście",
    "description": "Integrated Value Framework — zasady przywództwa, cykl tworzenia wartości i sześć wymiarów wartości biznesowej."
  },
  {
    "id": "approach-en",
    "language": "en",
    "path": "/en/my-approach/",
    "file": "en/my-approach/index.html",
    "partner": "approach-pl",
    "layout": "approach",
    "title": "My Approach",
    "description": "The Integrated Value Framework — leadership principles, the value creation lifecycle and six dimensions of business value."
  },
  {
    "id": "privacy-pl",
    "language": "pl",
    "path": "/pl/prywatnosc/",
    "file": "pl/prywatnosc/index.html",
    "partner": "privacy-en",
    "layout": "privacy",
    "title": "Prywatność",
    "description": "Informacje o prywatności, hostingu, kontakcie i przysługujących prawach."
  },
  {
    "id": "privacy-en",
    "language": "en",
    "path": "/en/privacy/",
    "file": "en/privacy/index.html",
    "partner": "privacy-pl",
    "layout": "privacy",
    "title": "Privacy",
    "description": "Privacy information about hosting, correspondence and your rights."
  }
].map(Object.freeze))
export const routes=Object.freeze([...staticRoutes,...articleRoutes(articles).map(Object.freeze)])
export const indexableRoutes=Object.freeze([gateway,...routes])
export const routeById=id=>routes.find(r=>r.id===id)
export const routeFor=(language,layout)=>routes.find(r=>r.language===language&&r.layout===layout)
export const routeForPath=path=>routes.find(r=>r.path===(path.endsWith('/')?path:path+'/'))
export const homeFor=language=>routeFor(language,'home')
export const partnerFor=route=>routeById(route.partner)
export const absolute=path=>new URL(path,canonicalOrigin).href
export const navigationFor=route=>['home','about','expertise','approach',...(articles.length?['insights']:[]),'contact'].map(id=>{
 const destination=routeFor(route.language,id)
 return {id,href:destination.path,current:destination.id===route.id||(id==='insights'&&route.layout==='article')}
})
export function sitemap(){
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+indexableRoutes.map(r=>{
  const pair=r===gateway?languages.map(homeFor):[r,partnerFor(r)].sort((a,b)=>languages.indexOf(a.language)-languages.indexOf(b.language))
  const links=pair.map(p=>'    <xhtml:link rel="alternate" hreflang="'+p.language+'" href="'+absolute(p.path)+'" />').join('\n')
  return '  <url>\n    <loc>'+absolute(r.path)+'</loc>\n'+links+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+absolute('/')+'" />\n  </url>'
 }).join('\n')+'\n</urlset>\n'
}
