import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
const read = path => readFileSync(path,'utf8');
const root = 'https://mkt.getgroove.me/';
const pages = [
  ['','Playbook','Modern SEO Playbook','Plan a search project from the first crawl to a verified conversion. Use six delivery checkpoints, nine entity checks and a four-step client roadmap.'],
  ['seo','SEO','Technical SEO audit checklist','Trace a missing landing page from its first internal link to the search index. Test redirects, canonical URLs, rendered content and mobile performance.'],
  ['aeo','AEO','Answer engine optimization','Turn a customer question into a precise answer with conditions, examples and a next step. Test whether the answer still makes sense out of context.'],
  ['geo','GEO','Generative engine optimization','Measure which sources AI answers cite. Run a repeatable comparison of mentions, linked citations and factual accuracy across a set of buyer questions.'],
  ['entity-building','Entity building','Entity building for SEO','Connect a brand, service and location across page copy, internal links and structured data. Use nine checks to catch ambiguous or conflicting facts.']
].map(([slug,label,title,description])=>({slug,label,title,description,path:'/en/'+(slug ? slug+'/' : '')}));
const alternates = [['vi',''],['en','en/'],['x-default','']].map(([lang,path]) =>
  `<link rel="alternate" hreflang="${lang}" href="${root+path}">`).join('\n');
const vi = read('seo-scope-architecture.html');
writeFileSync('dist/index.html',vi.replace('</head>',alternates+'\n</head>'));
const links = current => pages.map(p=>`<a href="${p.path}"${p===current?' aria-current="page"':''}>${p.label}</a>`).join('');
for (const page of pages) {
  const {slug,title,description,path}=page;
  const url = root+path.slice(1);
  const image = root+'modern-seo.png';
  const tab = slug ? title+' | Modern SEO Playbook' : title+' for Search Engines and AI | English';
  const graph = [
    {'@type':'WebSite','@id':root+'#website',name:'Modern SEO Playbook',url:root,inLanguage:['vi','en']},
    {'@type':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'en',isPartOf:{'@id':root+'#website'},primaryImageOfPage:{'@type':'ImageObject',contentUrl:image,width:1200,height:630}}
  ];
  if(slug){
    graph.push({'@type':'BreadcrumbList','@id':url+'#trail',itemListElement:[pages[0],page].map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,item:root+p.path.slice(1)}))});
    graph[1].breadcrumb={'@id':url+'#trail'};
  }
  mkdirSync('dist'+path,{recursive:true});
  writeFileSync('dist'+path+'index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${tab}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${slug?'':alternates}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/en/guide.css">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Modern SEO Playbook">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${tab}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Modern SEO Playbook cover with six layers and a magnifying glass">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${tab}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="Modern SEO Playbook cover with six layers and a magnifying glass">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
</head><body id="top">
<header><nav aria-label="Guides"><a href="/en/" class="brand"><img width="32" height="32" src="/favicon.svg" alt="">Modern SEO</a>${links(page)}<a href="/" hreflang="vi" lang="vi">Tiếng Việt</a></nav></header>
<main>
<div class="intro">
<div class="label">${slug?'<a href="/en/">Modern SEO Playbook</a> / '+page.label:'Implementation guide'}</div>
<h1>${title}</h1><p>${description}</p>
</div>
${read('english/'+(slug||'playbook')+'.html')}
</main>
<footer><nav aria-label="More guides">${links(page)}<a href="#top">Back to top ↑</a></nav></footer>
</body></html>\n`);
}
writeFileSync('dist/en/guide.css',read('english/guide.css'));
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/',...pages.map(p=>p.path)].map(path=>'  <url><loc>'+root+path.slice(1)+'</loc></url>').join('\n')}
</urlset>\n`);
