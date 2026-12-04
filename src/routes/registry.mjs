export const canonicalOrigin = 'https://gregcieslik.pl'
export const languages = Object.freeze(['pl','en'])
export const routes = Object.freeze([
 Object.freeze({id:'home-pl',language:'pl',path:'/pl/',file:'pl/index.html',partner:'home-en',layout:'legacy-home'}),
 Object.freeze({id:'home-en',language:'en',path:'/en/',file:'en/index.html',partner:'home-pl',layout:'legacy-home'}),
])
export const homeFor=language=>routes.find(route=>route.language===language)
export const partnerFor=route=>routes.find(candidate=>candidate.id===route.partner)
export const absolute=path=>new URL(path,canonicalOrigin).href
export function sitemap(){
 const links=routes.map(r=>`    <xhtml:link rel="alternate" hreflang="${r.language}" href="${absolute(r.path)}" />`).join('\n')
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+routes.map(r=>'  <url>\n    <loc>'+absolute(r.path)+'</loc>\n'+links+'\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+absolute('/pl/')+'" />\n  </url>').join('\n')+'\n</urlset>\n'
}
