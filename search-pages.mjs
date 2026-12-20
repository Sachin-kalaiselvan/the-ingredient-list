import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'

const base = 'https://www.theingredientlist.co'
const product = 'https://threxa.theingredientlist.co'
const pages = [
  ['/', 'Web Design and Business Automation in Bengaluru | The Ingredient List', 'The Ingredient List builds websites and business workflows in Bengaluru. Explore Threxa CRM, corrugated box ERP and TallyPrime integration for Indian teams.'],
  ['/free-audit','Free Workflow Review | The Ingredient List','Book a free 20-minute consultation to review a sales, accounting or manufacturing task. Implementation and software pilots are priced separately.'],
  ['/work/smart-packaging','Smart Packaging Solutions Website | The Ingredient List','Explore the Smart Packaging Solutions website project for a Bengaluru corrugated packaging business, including the product and enquiry experience.'],
  ['/privacy','Privacy Policy | The Ingredient List','Learn how The Ingredient List handles personal information and how to contact us with a privacy question.'],
  ['/terms','Terms and Conditions | The Ingredient List','Review project scope, payment milestones, revisions and ownership terms for services from The Ingredient List.']
]
const template = await readFile('dist/index.html','utf8')
const schema = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
const org = JSON.parse(template.match(schema)[1])
org.founder = {'@type':'Person', name:'Sachin Kalaiselvan', sameAs:'https://www.linkedin.com/in/sachinjk11/'}
org.brand = {'@type':'Brand',name:'Threxa',url:product+'/'}
org.description = pages[0][2]
delete org.sameAs
delete org.priceRange
const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
for (const [route,title,description] of pages) {
  const url = base + route
  const graph = [org,{'@type':'WebSite','@id':base+'/#site',url:base+'/',name:org.name,publisher:{'@id':org['@id']}},
    {'@type':'WebPage',url,name:title,description,inLanguage:'en-IN',isPartOf:{'@id':base+'/#site'}}]
  const html = template.replace('<html lang="en">','<html lang="en-IN">')
    .replace(/<title>.*?<\/title>/, '<title>'+escape(title)+'</title>')
    .replace(/(<link rel="canonical" href=")[^"]+/, '$1'+url)
    .replace(/(<meta (?:property|name)="([^"]+)" content=")[^"]*/g,(all,prefix,key)=>{
      const content = {description,'og:url':url,'og:title':title,'og:description':description,'twitter:title':title,'twitter:description':description}[key]
      return content ? prefix+escape(content) : all
    })
    .replace(schema,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph})+'</script>')
    .replace('<div id="root"></div>', '<div id="root"><main><h1>'+escape(title)+'</h1><p>'+escape(description)+'</p><nav>'+pages.filter(([path])=>route!==path).map(([path,label])=>'<a href="'+path+'">'+escape(label.split(' | ')[0])+'</a>').join(' · ')+'</nav><p><a href="'+product+'/crm">Sales CRM</a> · <a href="'+product+'/erp">Corrugated box ERP</a> · <a href="'+product+'/">TallyPrime integration</a></p></main></div>')
  const target = 'dist'+(route==='/'?'':route)+'/index.html'
  await mkdir(dirname(target),{recursive:true})
  await writeFile(target,html)
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(([path])=>'  <url><loc>'+base+path+'</loc></url>').join('\n')+'\n</urlset>\n')
