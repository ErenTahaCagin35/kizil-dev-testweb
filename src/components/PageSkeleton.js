import {createElement as h} from 'react'

export function PageSkeleton(){
 return h('div',{className:'page-skeleton',role:'status','aria-label':'Sayfa içeriği yükleniyor'},
  h('span',{className:'skeleton-line skeleton-kicker'}),
  h('span',{className:'skeleton-line skeleton-title'}),
  h('span',{className:'skeleton-line skeleton-copy'}),
  h('span',{className:'skeleton-line skeleton-copy short'}),
  h('div',{className:'skeleton-grid'},h('i'),h('i'),h('i')),
  h('span',{className:'sr-only'},'İçerik yükleniyor...')
 )
}
