import {blogArticles} from './blogArticles.js'

export function taxonomySlug(value){
 return value.toLocaleLowerCase('tr').replaceAll('â','a').replaceAll('ç','c').replaceAll('ğ','g').replaceAll('ı','i').replaceAll('ö','o').replaceAll('ş','s').replaceAll('ü','u').replaceAll('&',' ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
}

export const blogCategories=[...new Set(blogArticles.map(article=>article.category))].map(name=>({name,slug:taxonomySlug(name),count:blogArticles.filter(article=>article.category===name).length}))
export const blogTags=[...new Set(blogArticles.flatMap(article=>article.tags))].sort((a,b)=>a.localeCompare(b,'tr')).map(name=>({name,slug:taxonomySlug(name),count:blogArticles.filter(article=>article.tags.includes(name)).length}))

export function getBlogCategoryBySlug(slug){return blogCategories.find(category=>category.slug===slug)}
export function getBlogTagBySlug(slug){return blogTags.find(tag=>tag.slug===slug)}

export function getBlogCollection(kind,slug){
 const taxonomy=kind==='category'?getBlogCategoryBySlug(slug):kind==='tag'?getBlogTagBySlug(slug):undefined
 if(!taxonomy)return undefined
 const articles=blogArticles.filter(article=>kind==='category'?article.category===taxonomy.name:article.tags.includes(taxonomy.name))
 return {kind,...taxonomy,articles,description:kind==='category'?taxonomy.name+' kategorisindeki yazılım, ürün ve teknoloji içeriklerini keşfedin.':'“'+taxonomy.name+'” etiketiyle eşleşen yazıları ve ilgili rehberleri keşfedin.'}
}
