'use strict'
const $=x=>document.getElementById(x), text=new TextEncoder(), decode=new TextDecoder()
let busy=false,rev=0,idle=0,view=null,cache=null
for(let i=0;i<30;i++){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M-150 '+(130+9*i)+' C340 '+(560-11*i)+' 360 140 810 306 S1330 '+(710-13*i)+' 1800 '+(36+10*i))
 path.setAttribute('opacity',.25+.62*Math.sin(Math.PI*i/30))
 $('tide').append(path)
}
function statusText(s,ok=false){$('status').textContent=s;$('status').toggleAttribute('data-ok',ok)}
async function fetchBin(file){
 if(!/^(?:start|[a-f0-9]{24})\.bin$/.test(file))throw Error('name')
 const r=await fetch(file,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:file==='start.bin'?'no-store':'default'})
 if(!r.ok)throw Error('network')
 return new Uint8Array(await r.arrayBuffer())
}
async function readBox(file,raw,key){
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),additionalData:text.encode('caitu/v1/'+file)},key,raw.slice(12))
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
}
function resetClock(){
 clearTimeout(idle);if(!window.portal)return
 idle=setTimeout(lock,30*60*1000)
}
function watch(w){
 for(const name of ['pointerdown','keydown','wheel','touchstart'])w.addEventListener(name,resetClock,{passive:true,capture:true})
}
watch(window)
function home(){
 if(!window.portal)return
 $('viewer').hidden=true;$('viewer').replaceChildren();$('shelf').hidden=false
 document.title='财兔 · 管理人资料库'
 if(view!==null){window.scrollTo(0,view);view=null}
}
function openProfile(slug,mode){
 view=scrollY
 const frame=document.createElement('iframe')
 frame.title='管理人资料与讲解'
 frame.allowFullscreen=true
 frame.onload=()=>{if(frame.contentWindow)watch(frame.contentWindow)}
 frame.src='reader.html#'+encodeURIComponent(slug)+'/'+mode
 $('viewer').replaceChildren(frame);$('viewer').hidden=false;$('shelf').hidden=true
}
function clearSecret(){
 $('secret').value='';$('secret').type='password';$('reveal').textContent='显示';$('reveal').setAttribute('aria-pressed','false')
}
function lock(){
 rev++;clearTimeout(idle)
 $('viewer').replaceChildren();$('viewer').hidden=true;view=null;window.portal=null
 $('shelf').hidden=true;$('login').hidden=false;$('cards').replaceChildren()
 $('facet').options.length=1;$('filter').options.length=1;$('find').value='';$('stats').textContent=''
 document.title='财兔 · 管理人资料库';clearSecret();statusText('');window.scrollTo(0,0)
}
window.addEventListener('pagehide',lock)
$('lock').onclick=lock
$('reveal').onclick=()=>{
 const show=$('secret').type==='password'
 $('secret').type=show?'text':'password'
 $('reveal').setAttribute('aria-pressed',String(show));$('reveal').textContent=show?'隐藏':'显示'
}
function el(tag,content){
 const n=document.createElement(tag)
 if(content)n.textContent=content
 return n
}
function gallery(){
 const opts=new Set()
 const cards=document.createDocumentFragment()
 for(const m of window.portal.profiles){
  for(const v of m.coreTypes)opts.add(v)
  const tile=el('article'),row=el('div'),foot=el('footer')
  row.append(el('h2',m.name),el('small',m.model.title))
  const open=el('button','阅读资料'),show=el('button','展示讲解 ↗')
  open.onclick=()=>openProfile(m.slug,'a');show.onclick=()=>openProfile(m.slug,'b/0/0')
  foot.append(open,show);tile.append(row,el('p',m.model.what),foot)
  tile.dataset.type=m.t
  tile.dataset.models=m.coreTypes.join('|')
  tile.dataset.joint=m.model.routes.flatMap(r=>m.model.roots.filter(k=>r.code===k.c||r.extra===k.c).flatMap(k=>[r.name,...(r.mode==='双'?['杠杆']:r.mode==='中'?['对冲']:[])].map(t=>k.name+':'+t))).join('|')
  tile.dataset.topics=m.discover.join('|')
  tile.dataset.match=[m.name,m.company,m.t,m.lead.title,m.model.what,m.model.how,...m.discover,...m.b.map(c=>c.tab)].join(' ').toLowerCase()
  cards.append(tile)
 }
 for(const t of opts)$('filter').add(new Option(t,t))
 const topics=['量化选股','杠杆','固收底仓','风险分档','对冲','指数增强','市场中性','股票多空','CTA','宏观策略','多资产','套利','期权','可转债','债券','择时','日内交易']
 const pick=$('facet');pick.options.length=1
 for(const t of topics)if(window.portal.profiles.some(m=>m.discover.includes(t)))pick.add(new Option(t,t))
 $('cards').replaceChildren(cards)
 $('login').hidden=true;$('shelf').hidden=false
 filter();window.scrollTo(0,0)
}
function filter(){
 let n=0
 const value=$('find').value.trim().toLowerCase(),chosen=$('filter').value
 for(const tile of $('cards').children){
  tile.hidden=Boolean($('facet').value&&!tile.dataset.topics.split('|').includes($('facet').value))||Boolean(chosen&&(!tile.dataset.models.split('|').includes(chosen)||(['杠杆','择时','固收底仓','市场中性','指数增强','对冲','风险分档'].includes($('facet').value)&&!tile.dataset.joint.split('|').includes(chosen+':'+$('facet').value))))||!tile.dataset.match.includes(value)
  if(!tile.hidden)n++
 }
 $('stats').textContent=n+' 家管理人　·　'+($('facet').value||chosen||($('filter').options.length-1)+' 类策略')
 $('empty').hidden=n>0
}
$('facet').onchange=filter;$('find').oninput=filter;$('filter').onchange=filter
$('unlock').addEventListener('submit',async e=>{
 e.preventDefault()
 if(busy)return
 if(!window.isSecureContext||!window.crypto?.subtle||!window.DecompressionStream){statusText('请使用新版 Edge、Chrome 或 Safari 打开 HTTPS 链接。');return}
 const ticket=++rev
 let pass=$('secret').value.replace(/[\s-]+/g,'').toUpperCase()
 if(!pass){statusText('请输入访问口令。');return}
 busy=true;$('enter').disabled=true;$('secret').disabled=true
 statusText('正在打开资料库…',true)
 try{
  const raw=await(cache??fetchBin('start.bin'))
  cache=raw
  const password=await crypto.subtle.importKey('raw',text.encode(pass),'PBKDF2',false,['deriveKey'])
  pass=''
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',iterations:600000,salt:raw.slice(0,16),hash:'SHA-256'},password,{name:'AES-GCM',length:256},false,['decrypt'])
  const {files,profiles,paired}=await readBox('start.bin',raw.slice(16),key)
  if(ticket!==rev)return
  if(!Array.isArray(profiles)||!profiles.length)throw Error('load')
  const packet=async name=>{
    const file=files[name]
    const body=await fetchBin(file)
    return readBox(file,body,key)
  }
  window.portal=Object.freeze({profiles,packet,paired,home})
  clearSecret();statusText('');gallery();resetClock()
 }catch(err){
  if(ticket===rev){
   statusText(err.name==='OperationError'?'访问口令不正确，请检查后再试。':'资料载入失败，请检查网络后刷新重试。')
   clearSecret()
  }
 }finally{busy=false;$('enter').disabled=false;$('secret').disabled=false}
})