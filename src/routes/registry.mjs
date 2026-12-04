export const canonicalOrigin = 'https://gregcieslik.pl'
export const languages = Object.freeze(['pl','en'])
export const gateway = Object.freeze({id:'gateway',path:'/',file:'index.html',layout:'gateway'})
export const routes = Object.freeze([
 Object.freeze({id:'home-pl',language:'pl',path:'/pl/',file:'pl/index.html',partner:'home-en',layout:'home'}),
 Object.freeze({id:'home-en',language:'en',path:'/en/',file:'en/index.html',partner:'home-pl',layout:'home'}),
])
export const indexableRoutes=Object.freeze([gateway,...routes])
export const homeFor=language=>routes.find(route=>route.language===language)
export const partnerFor=route=>routes.find(candidate=>candidate.id===route.partner)
export const absolute=path=>new URL(path,canonicalOrigin).href
export const homeNavigation=Object.freeze([
 {id:'home',href:'#top'}, {id:'about',href:'#about'}, {id:'expertise',href:'#expertise'}, {id:'approach',href:'#approach'}, {id:'contact',href:'#contact'},
].map(Object.freeze))
export function sitemap(){
 const links=routes.map(r=>`    <xhtml:link rel="alternate" hreflang="${r.language}" href="${absolute(r.path)}" />`).join('\n')
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+indexableRoutes.map(r=>'  <url>\n    <loc>'+absolute(r.path)+'</loc>\n'+links+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+absolute(gateway.path)+'" />\n  </url>').join('\n')+'\n</urlset>\n'
}
