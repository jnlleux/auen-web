'use strict';
/* Әуен каталогы, веб-нұсқа. Дерек көзі: iTunes Search API. Жеке дерек тек осы браузерде (localStorage). */
const $=(s,r=document)=>r.querySelector(s),view=$('#view'),audio=$('#audio');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={
 play:'M8 5v14l11-7z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',next:'M6 18l8.5-6L6 6zM16 6h2v12h-2z',prev:'M6 6h2v12H6zM9.5 12l8.5 6V6z',
 home:'M12 4.3 5 9.8V20h5v-6h4v6h5V9.8zM12 2l9 7v13h-9v-6h0v6H3V9z',heart:'M12 21l-1.4-1.3C5.4 15 2 11.9 2 8.1 2 5 4.4 2.6 7.5 2.6c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1C19.6 2.6 22 5 22 8.1c0 3.8-3.4 6.9-8.6 11.6z',
 heartO:'M16.5 3c-1.7 0-3.4.8-4.5 2.1C10.9 3.8 9.200 3 7.500 3 4.400 3 2 5.400 2 8.500c0 3.800 3.400 6.900 8.600 11.500L12 21.300l1.400-1.300C18.600 15.400 22 12.300 22 8.500 22 5.400 19.600 3 16.500 3zm-4.400 15.600l-.1.1-.1-.1C7.100 14.200 4 11.400 4 8.500 4 6.500 5.500 5 7.500 5c1.500 0 3 1 3.600 2.400h1.900C13.500 6 15 5 16.500 5c2 0 3.500 1.500 3.500 3.500 0 2.900-3.100 5.700-7.900 10.100z',
 list:'M3 6h12v2H3zM3 10h12v2H3zM3 14h8v2H3zM17 6v8.200a3 3 0 1 0 2 2.800V8h3V6z',add:'M3 6h12v2H3zM3 10h12v2H3zM3 14h8v2H3zM16 12v4h-4v2h4v4h2v-4h4v-2h-4v-4z',
 review:'M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H5.200L4 17.200V4h16zM7 9h10v2H7zM7 6h10v2H7zM7 12h6v2H7z',
 search:'M15.500 14h-.8l-.3-.3a6.500 6.500 0 1 0-.7.7l.3.3v.8l5 5 1.500-1.500zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z',
 close:'M19 6.400 17.600 5 12 10.600 6.400 5 5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12z',back:'M20 11H7.800l5.600-5.600L12 4l-8 8 8 8 1.400-1.400L7.800 13H20z',down:'M7.400 8.600 12 13.200l4.600-4.600L18 10l-6 6-6-6z',
 star:'M12 17.300 18.200 21l-1.600-7L22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200 7.500 14l-1.700 7z',starO:'M22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200 7.500 14l-1.700 7 6.200-3.700 6.200 3.700-1.600-7zM12 15.400l-3.800 2.300 1-4.300-3.300-2.900 4.400-.4L12 6.100l1.700 4 4.400.4-3.300 2.900 1 4.300z',
 moon:'M12 3a9 9 0 1 0 9 9c0-.5 0-.9-.1-1.400A5.400 5.400 0 0 1 12.500 6c0-1 .3-2 .8-2.900C12.900 3 12.400 3 12 3zm0 16a7 7 0 0 1-2.200-13.600 7.400 7.400 0 0 0 8.700 8.700A7 7 0 0 1 12 19z',
 sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3zM4.200 5.600l1.400-1.400 2.100 2.100-1.400 1.400zM16.300 17.700l1.400-1.400 2.100 2.100-1.400 1.400zM4.200 18.400l2.100-2.100 1.400 1.400-2.100 2.100zM16.300 6.300l2.100-2.100 1.400 1.400-2.100 2.100z',
 shuffle:'M10.600 9.200 5.400 4 4 5.400l5.200 5.200zM14.500 4l2 2L4 18.600 5.400 20 18 7.500l2 2V4zm.3 9.400-1.400 1.400 3.100 3.100-2 2.100H20v-5.500l-2 2z',repeat:'M7 7h10v3l4-4-4-4v3H5v6h2zM17 17H7v-3l-4 4 4 4v-3h12v-6h-2z',
 share:'M12 2 7.500 6.500l1.400 1.400L11 5.800V15h2V5.800l2.100 2.100 1.400-1.400zM5 10v11h14V10h-4v2h2v7H7v-7h2v-2z',trash:'M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM8 9h8v10H8zM15.500 4l-1-1h-5l-1 1H5v2h14V4z',
 check:'M9 16.200 4.800 12l-1.400 1.400L9 19 21 7l-1.400-1.400z',plus:'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z',note:'M12 3v10.600A4 4 0 1 0 14 17V7h4V3z',cloud:'M19.400 10A7.500 7.500 0 0 0 7.600 5.700L9 7.200A5.500 5.500 0 0 1 17.500 11.500v.5H19a3 3 0 0 1 2 5.200l1.400 1.400A5 5 0 0 0 19.400 10zM3 5.300 5.800 8A6 6 0 0 0 6 20h11.700l2 2L21 20.700 4.300 4zM7.700 10l8 8H6a4 4 0 0 1 0-8z'
};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const art=(u,s)=>u?u.replace(/\/\d+x\d+bb/,`/${s}x${s}bb`):'';
const img=(u,s)=>u?`<img src="${esc(art(u,s))}" alt="" width="${s}" height="${s}" loading="lazy">`:`<span class="ph">${ic('note')}</span>`;
const time=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// Браузерлердің көбінде қазақша ай атауы жоқ («2026 M12 28» шығады)
const MON=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];
const date=t=>{const d=new Date(t);return`${d.getFullYear()} ж. ${d.getDate()} ${MON[d.getMonth()]}`};
const short=s=>(s||'').replace(/ - (Single|EP)$/,'');
const num=n=>new Intl.NumberFormat('kk-KZ').format(n);

/* ---------- Сақтау ---------- */
const db={get(k,d){try{return JSON.parse(localStorage.getItem('auen.'+k))??d}catch{return d}},
 set(k,v){try{localStorage.setItem('auen.'+k,JSON.stringify(v));return true}catch{toast('Браузер жады толы не жабық: сақталмады');return false}}};
let liked=db.get('liked',[]),history_=db.get('history',[]),playlists=db.get('playlists',[]),reviews=db.get('reviews',{});
const slim=t=>({id:t.id,name:t.name,artist:t.artist,artistId:t.artistId,albumId:t.albumId,album:t.album,art:t.art,url:t.url,ms:t.ms});
const isLiked=id=>liked.some(t=>t.id===id);

/* ---------- Дерек ---------- */
let catalog={artists:[],tracks:[]},kui=[];
const mem=new Map;
async function api(path,params){
 const key=path+'?'+new URLSearchParams({...params,country:'KZ'});
 if(mem.has(key))return mem.get(key);
 // media=music қойылмайды: iPhone-да Apple сұранысты Music қолданбасына бұрып жібереді
 const c=new AbortController,to=setTimeout(()=>c.abort(),15000);
 try{
  const r=await fetch('https://itunes.apple.com/'+key,{signal:c.signal});
  if(r.status===403||r.status===429)throw new Error('limit');
  if(!r.ok)throw new Error('server');
  const list=(await r.json()).results||[];mem.set(key,list);return list;
 }finally{clearTimeout(to)}
}
const why=e=>!navigator.onLine?['Интернет жоқ','Байланысты тексеріп, қайталап көріңіз.']:e?.message==='limit'?['Сұраныс тым көп','Бір минут күтіп, қайталаңыз.']:e?.name==='AbortError'?['Сервер ұзақ үндемеді','Қайталап көріңіз.']:['Дерек жүктелмеді','Қайталап көріңіз.'];
const toTrack=x=>({id:x.trackId,name:x.trackName,artist:x.artistName,artistId:x.artistId,albumId:x.collectionId,album:x.collectionName,art:x.artworkUrl100,url:x.previewUrl,ms:x.trackTimeMillis,no:x.trackNumber,disc:x.discNumber});
const toAlbum=x=>({id:x.collectionId,name:short(x.collectionName),artist:x.artistName,artistId:x.artistId,art:x.artworkUrl100,year:(x.releaseDate||'').slice(0,4),count:x.trackCount,genre:x.primaryGenreName,link:x.collectionViewUrl});
const uniq=(a,f)=>{const s=new Set;return a.filter(x=>{const k=f(x);return!s.has(k)&&s.add(k)})};
const songs=l=>uniq(l.filter(x=>x.wrapperType==='track'&&x.kind==='song'&&x.trackId).map(toTrack),t=>(t.name+'|'+t.artist).toLowerCase());
const albums=l=>uniq(l.filter(x=>x.wrapperType==='collection'&&x.collectionId).map(toAlbum),a=>a.id);

/* Қазақша іздеу: қолданбадағы KazakhSearch.kt ережесі */
const LAT={а:'a',ә:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'i',к:'k',қ:'k',л:'l',м:'m',н:'n',ң:'n',о:'o',ө:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ұ:'u',ү:'u',ф:'f',х:'h',һ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'y',і:'i',ь:'',э:'e',ю:'yu',я:'ya'};
const latin=s=>{const t=s.toLowerCase();if(![...t].some(c=>c in LAT))return[];const f=q=>[...t].map(c=>c==='қ'?q:LAT[c]??c).join('');return[...new Set([f('k'),f('q')])]};
const keyOf=s=>(latin(s)[0]??s.toLowerCase()).normalize('NFD').replace(/[^\p{L}\p{N}]/gu,'').replace(/q/g,'k');
async function find(q){
 const terms=[...new Set([q,...latin(q)])];
 const res=await Promise.allSettled(terms.map(term=>api('search',{term,entity:'album,song',limit:'50'})));
 const ok=res.filter(r=>r.status==='fulfilled');if(!ok.length)throw res[0].reason;
 const all=ok.flatMap(r=>r.value),k=keyOf(q),rank=x=>{const n=keyOf(x.name),a=keyOf(x.artist);return n===k?0:a===k?1:n.startsWith(k)||a.startsWith(k)?2:n.includes(k)||a.includes(k)?3:4};
 const sort=l=>l.map((x,i)=>[rank(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
 return{tracks:sort(songs(all)),albums:sort(albums(all))};
}

/* ---------- Плеер ---------- */
const S={queue:[],i:-1,source:'',shuffle:false,repeat:false,error:false,loading:false,wave:null,base:[]};
const cur=()=>S.queue[S.i];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function start(list,id,wave=null){
 list=list.filter(t=>t.url);const t=list.find(x=>x.id===id)||list[0];if(!t)return;
 if(cur()?.id===t.id&&!S.error&&S.wave===wave)return toggle();
 S.base=list;S.wave=wave;S.queue=S.shuffle&&!wave?[t,...mix(list.filter(x=>x!==t))]:list;S.i=S.queue.indexOf(t);load();
}
function load(){
 const t=cur();if(!t)return;S.error=false;S.loading=true;audio.src=t.url;
 // play() басу әрекетінің ішінде бірден шақырылуы керек, әйтпесе iPhone рұқсат бермейді
 audio.play().catch(e=>{if(e.name!=='AbortError'){S.loading=false;if(e.name!=='NotAllowedError')S.error=true;paint()}});
 history_=[slim(t),...history_.filter(x=>x.id!==t.id)].slice(0,50);db.set('history',history_);
 if('mediaSession'in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:t.name,artist:t.artist,album:t.album||'',artwork:t.art?[{src:art(t.art,512),sizes:'512x512',type:'image/jpeg'}]:[]})}
 paint(true);
}
function toggle(){if(!cur())return;if(S.error||!audio.src)return load();audio.paused?audio.play().catch(()=>{}):audio.pause()}
function go(d){
 if(d<0&&audio.currentTime>3){audio.currentTime=0;return}
 if(S.wave&&S.queue.length-S.i<6)S.queue=[...S.queue,...waveBatch(S.wave,new Set(S.queue.slice(-60).map(t=>t.id)))];
 const n=S.i+d;if(n<0){audio.currentTime=0;return}
 if(n>=S.queue.length){audio.pause();audio.currentTime=0;return}
 S.i=n;load();
}
const seek=d=>{if(isFinite(audio.duration))audio.currentTime=Math.min(Math.max(0,audio.currentTime+d),audio.duration-.2)};
function stop(){audio.pause();audio.removeAttribute('src');audio.load();S.queue=[];S.i=-1;S.wave=null;S.loading=S.error=false;closePlayer();paint(true)}
audio.addEventListener('playing',()=>{S.loading=false;S.error=false;paint()});
for(const e of['play','pause'])audio.addEventListener(e,()=>paint());
audio.addEventListener('waiting',()=>{S.loading=true;paint()});
audio.addEventListener('ended',()=>{if(S.repeat){audio.currentTime=0;audio.play()}else go(1)});
audio.addEventListener('error',()=>{if(!audio.getAttribute('src'))return;S.error=true;S.loading=false;paint()});
audio.addEventListener('timeupdate',tick);audio.addEventListener('loadedmetadata',tick);
if('mediaSession'in navigator)for(const[a,f]of[['play',()=>audio.play()],['pause',()=>audio.pause()],['nexttrack',()=>go(1)],['previoustrack',()=>go(-1)]])try{navigator.mediaSession.setActionHandler(a,f)}catch{}
function tick(){
 const d=isFinite(audio.duration)?audio.duration:0,p=d?audio.currentTime/d:0,bar=$('#mini i');if(bar)bar.style.transform=`scaleX(${p})`;
 const r=$('#seek');if(r&&!r.dataset.drag){r.max=d||30;r.value=audio.currentTime;r.style.setProperty('--p',p*100+'%');r.setAttribute('aria-valuetext',time(audio.currentTime));$('#tNow').textContent=time(audio.currentTime);$('#tAll').textContent=d?time(d):'0:30'}
}

/* «Менің толқыным»: әр үшінші ән сүйікті орындаушыдан, бір орындаушы қатар келмейді */
const MODES={you:'Маған арналған',loved:'Сүйіктілер',fresh:'Жаңа есімдер',calm:'Тыныш',energy:'Сергек'};
function waveBatch(mode,skip=new Set){
 const loved=new Set([...liked,...history_.slice(0,10)].map(t=>t.artist)),known=new Set([...liked,...history_].map(t=>t.artist));
 let pool=catalog.tracks.filter(t=>!skip.has(t.id));
 const f={calm:t=>t.sec==='calm',energy:t=>t.sec==='energy',loved:t=>loved.has(t.artist),fresh:t=>!known.has(t.artist),you:t=>t.sec==='kz'||t.sec==='pop'||loved.has(t.artist)}[mode];
 const fit=pool.filter(f);pool=mix(fit.length>4?fit:pool);
 const a=pool.filter(t=>loved.has(t.artist)),b=pool.filter(t=>!loved.has(t.artist)),out=[];
 while(out.length<20&&(a.length||b.length)){const src=!b.length||a.length&&out.length%3===0?a:b,last=out.at(-1)?.artist;let i=src.findIndex(t=>t.artist!==last);out.push(src.splice(Math.max(0,i),1)[0])}
 return out;
}
function wave(mode){if(S.wave===mode)return toggle();const q=waveBatch(mode);if(q.length)start(q,q[0].id,mode)}

/* ---------- Көрініс бөліктері ---------- */
const lists=new Map;let listNo=0;
const keep=l=>{const k='l'+(++listNo);lists.set(k,l);return k};
function tracks(list,{numbered=false,remove=''}={}){
 const k=keep(list);
 return`<ul class="list">${list.map((t,i)=>`<li class="track" data-id="${t.id}"><button class="hit" data-act="play" data-list="${k}" data-id="${t.id}" ${t.url?'':'disabled'}>${numbered?`<span class="no num">${i+1}</span>`:img(t.art,100)}<span class="grow"><b class="clip">${esc(t.name)}</b><span class="small muted clip" style="display:block">${t.url?esc(t.artist):'Үзіндісі жоқ'}</span></span><span class="small muted num">${t.url?'0:30':''}</span></button>
 <button class="icon" data-act="${remove?'unlist':'addTo'}" data-pl="${remove}" data-list="${k}" data-id="${t.id}" aria-label="${remove?'Плейлисттен алу':'Плейлистке қосу'}: ${esc(t.name)}">${ic(remove?'close':'add')}</button></li>`).join('')}</ul>`;
}
const albumCell=a=>`<a class="cell" href="#/album/${a.id}" style="text-decoration:none">${img(a.art,300)}<b class="clip">${esc(a.name)}</b><span class="small muted clip" style="display:block">${esc(a.year||a.artist)}</span></a>`;
const stars=n=>`<span class="stars show" role="img" aria-label="Баға: 5-тен ${n}">${[1,2,3,4,5].map(i=>ic(i<=n?'star':'starO')).join('')}</span>`;
const starInput=n=>`<div class="stars" role="group" aria-label="Сіздің бағаңыз">${[1,2,3,4,5].map(i=>`<button data-act="rate" data-n="${i}" aria-label="${i} жұлдыз" aria-pressed="${i===n}">${ic(i<=n?'star':'starO')}</button>`).join('')}</div>`;
const empty=(icon,t,p,btn='')=>`<div class="empty">${ic(icon)}<h2>${t}</h2><p class="muted">${p}</p>${btn}</div>`;
const fail=e=>{const[a,b]=why(e);return empty('cloud',a,b,'<button class="btn" data-act="retry">Қайталау</button>')};
const skel=n=>`<div role="status" aria-label="Жүктеліп жатыр">${'<div class="skel"></div>'.repeat(n)}</div>`;
const back=t=>`<div class="row"><button class="icon" data-act="back" aria-label="Артқа" style="margin-left:-12px">${ic('back')}</button><span class="grow"></span>${t||''}</div>`;
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800)}
const isDark=()=>document.documentElement.dataset.theme==='dark';
function setTheme(t,save){document.documentElement.dataset.theme=t;$('meta[name=theme-color]').content=t==='dark'?'#15122A':'#F7F4FB';if(save)db.set('theme',t)}

/* ---------- Беттер ---------- */
let query='',filter='all',found=null,searchNo=0,deb;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let installEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('#install')?.removeAttribute('hidden')});
function home(){
 view.innerHTML=`<h1 class="skip">Әуен каталогы</h1><div class="row"><label class="search">${ic('search')}<input id="q" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ән не орындаушы" aria-label="Ән не орындаушы" value="${esc(query)}"><button class="icon" id="clear" data-act="clear" aria-label="Іздеуді тазалау" ${query?'':'hidden'}>${ic('close')}</button></label>
 <button class="icon" data-act="theme" aria-label="${isDark()?'Ашық тақырып':'Қараңғы тақырып'}">${ic(isDark()?'sun':'moon')}</button></div><div id="body"></div>`;
 query.trim()?(found?showFound():search()):showHome();
}
function hello(){const h=new Date().getHours();return h<6?'Қайырлы түн':h<12?'Қайырлы таң':h<18?'Қайырлы күн':'Қайырлы кеш'}
function showHome(){
 const b=$('#body'),kz=catalog.artists.filter(a=>a.sec==='kz'),al=uniq(catalog.tracks.filter(t=>t.sec==='kz').map(t=>({id:t.albumId,name:short(t.album),artist:t.artist,art:t.art,year:t.year})),a=>a.id);
 const pick=[];const by=new Map;for(const a of al){const n=by.get(a.artist)||0;if(n<1){pick.push(a);by.set(a.artist,n+1)}}
 b.innerHTML=`<h2 style="margin-top:24px;font-size:26px;line-height:32px">${hello()}</h2>
 <div class="wave"><canvas aria-hidden="true"></canvas><button class="sun" data-act="wave" data-mode="" aria-label="«Менің толқынымды» қосу">${ic('play')}</button><div class="text"><h2>Менің толқыным</h2><p class="clip" id="waveNow">Талғамыңызға қарай бітпейтін музыка</p><div class="chips" role="group" aria-label="Көңіл күй">${Object.entries(MODES).map(([k,n])=>`<button class="chip" data-act="wave" data-mode="${k}" aria-pressed="false">${n}</button>`).join('')}</div></div></div>
 ${standalone()?'':`<button class="item" id="install" data-act="install" style="margin-top:16px" ${isIOS||installEvt?'':'hidden'}>${ic('share')}<span class="grow"><b style="font-weight:500">Экранға белгіше қосу</b><span class="small muted" style="display:block">Қолданба сияқты бір басумен ашылады</span></span></button>`}
 ${kz.length?`<section class="block"><div class="head"><h2>Қазақ орындаушылары</h2></div><div class="shelf">${kz.map(a=>`<a class="cell round" href="#/artist/${a.id}" style="text-decoration:none">${img(a.art,200)}<b class="clip">${esc(a.name)}</b></a>`).join('')}</div></section>
 <section class="block"><div class="head"><h2>Альбомдар</h2></div><div class="shelf">${pick.map(a=>albumCell({...a,year:''})).join('')}</div></section>`:''}
 <section class="block"><a class="item" href="#/kui" style="text-decoration:none"><span class="ph">${ic('note')}</span><span class="grow"><h3>Күй тарихы</h3><span class="muted small">Күйшілер мен күйлердің шығу тарихы</span></span></a></section>
 ${history_.length?`<section class="block"><div class="head"><h2>Жақында тыңдағаныңыз</h2></div>${tracks(history_.slice(0,5))}</section>`:''}
 <p class="muted small center" style="margin-top:32px">Үзінділер мен мұқабалар: iTunes. Плейлист пен рецензия тек осы браузерде сақталады.</p>`;
 waveInit();paint();
}
async function search(){
 const q=query.trim(),b=$('#body');if(!b)return;if(!q){found=null;return showHome()}
 const no=++searchNo;b.innerHTML=`<div style="margin-top:24px">${skel(6)}</div>`;
 try{const r=await find(q);if(no!==searchNo)return;found=r;$('#body')&&showFound()}catch(e){if(no!==searchNo||!$('#body'))return;found=null;$('#body').innerHTML=fail(e)}
}
function showFound(){
 const b=$('#body'),{tracks:t,albums:a}=found;
 if(!t.length&&!a.length){b.innerHTML=empty('search','Ештеңе табылмады',`«${esc(query.trim())}» бойынша нәтиже жоқ. Орындаушының атын латынша жазып көріңіз.`);return}
 const k=keyOf(query),best=filter==='all'&&a[0]&&(keyOf(a[0].artist).includes(k)||keyOf(a[0].name).includes(k))?a[0]:null;
 b.innerHTML=`<div class="chips" role="group" aria-label="Сүзгі">${[['all','Барлығы'],['tracks','Тректер'],['albums','Альбомдар']].map(([v,n])=>`<button class="chip" data-act="filter" data-v="${v}" aria-pressed="${filter===v}">${n}</button>`).join('')}</div>
 ${best?`<a class="top" href="#/album/${best.id}" style="text-decoration:none">${img(best.art,200)}<span class="grow"><span class="small">Ең жақсы сәйкестік</span><h2>${esc(best.name)}</h2><span class="small" style="display:block">${esc(best.artist)}</span><span class="small num">Альбом, ${esc(best.year)}</span></span></a>`:''}
 ${filter!=='tracks'?`<section class="block"><div class="head"><h2>Альбомдар</h2></div>${a.length?filter==='all'?`<div class="shelf">${a.filter(x=>x!==best).slice(0,12).map(albumCell).join('')}</div>`:`<div class="grid">${a.map(albumCell).join('')}</div>`:'<p class="muted">Альбом табылмады.</p>'}</section>`:''}
 ${filter!=='albums'?`<section class="block"><div class="head"><h2>Тректер</h2></div>${t.length?tracks(filter==='all'?t.slice(0,20):t):'<p class="muted">Трек табылмады.</p>'}</section>`:''}`;
 paint();
}
let page=null;
async function album(id){
 view.innerHTML=back()+skel(6);
 let l;try{l=await api('lookup',{id,entity:'song',limit:'200'})}catch(e){if(route().join()==='album,'+id)view.innerHTML=back()+fail(e);return}
 if(route()[0]!=='album'||route()[1]!==id)return;
 const a=albums(l)[0],t=l.filter(x=>x.wrapperType==='track'&&x.kind==='song').map(toTrack).sort((x,y)=>(x.disc-y.disc)||(x.no-y.no));
 if(!a){view.innerHTML=back()+empty('note','Альбом табылмады','Ол каталогтан алынған болуы мүмкін.','<a class="btn" href="#/">Басты бетке өту</a>');return}
 page={album:a,tracks:t};const r=reviews[a.id],can=t.some(x=>x.url);
 view.innerHTML=`${back()}<div class="hero">${img(a.art,400)}<div class="grow"><h1>${esc(a.name)}</h1><p style="margin-top:8px"><a href="#/artist/${a.artistId}">${esc(a.artist)}</a></p><p class="muted small num">${esc([a.year,num(t.length)+' трек'].filter(Boolean).join(', '))}</p></div></div>
 <button class="btn" data-act="playAlbum" ${can?'':'disabled'}>${ic('play')}<span>${can?'Үзіндіні тыңдау':'Үзіндісі жоқ'}</span></button>
 <div class="panel">${r?`<div class="head"><h3>Сіздің рецензияңыз</h3><a class="btn quiet" href="#/review/${a.id}">Өзгерту</a></div>${stars(r.rating)}${r.text?`<p style="margin-top:8px;white-space:pre-line">${esc(r.text)}</p>`:''}`:`<h3 class="center">Сіздің бағаңыз</h3>${starInput(0)}<p class="center small muted">Жұлдызды басып, рецензия жазыңыз</p>`}</div>
 <div style="margin-top:16px">${tracks(t,{numbered:true})}</div>${a.link?`<p style="margin-top:16px"><a class="link" href="${esc(a.link)}" target="_blank" rel="noopener">Apple Music-те ашу</a></p>`:''}`;
 paint();
}
async function artist(id){
 view.innerHTML=back()+skel(6);let s,al;
 try{[s,al]=await Promise.all([api('lookup',{id,entity:'song',limit:'50'}),api('lookup',{id,entity:'album',limit:'50'})])}catch(e){if(route().join()==='artist,'+id)view.innerHTML=back()+fail(e);return}
 if(route()[0]!=='artist'||route()[1]!==id)return;
 const t=songs(s),a=albums(al),n=[...s,...al].find(x=>x.wrapperType==='artist')?.artistName||t[0]?.artist;
 if(!n){view.innerHTML=back()+empty('note','Орындаушы табылмады','Іздеуден қайта ашып көріңіз.','<a class="btn" href="#/">Басты бетке өту</a>');return}
 const A=catalog.artists.find(x=>String(x.id)===id)?.art||t[0]?.art||a[0]?.art;
 view.innerHTML=`${back()}<div class="hero round">${img(A,400)}<div class="grow"><h1>${esc(n)}</h1><p class="muted small">${num(a.length)} альбом мен сингл</p></div></div>
 ${t.length?`<section class="block" style="margin-top:16px"><div class="head"><h2>Танымал әндер</h2></div>${tracks(t.slice(0,15))}</section>`:''}
 ${a.length?`<section class="block"><div class="head"><h2>Альбомдар</h2></div><div class="grid">${a.sort((x,y)=>y.year.localeCompare(x.year)).map(albumCell).join('')}</div></section>`:''}`;paint();
}
function plList(){
 view.innerHTML=`<div class="head" style="flex-wrap:wrap"><h1 style="white-space:nowrap">Плейлисттер</h1>${playlists.length?`<button class="btn" data-act="newPl">${ic('plus')}Жаңа плейлист</button>`:''}</div>
 ${playlists.length?playlists.map(p=>`<a class="item" href="#/playlist/${p.id}" style="text-decoration:none">${img(p.tracks[0]?.art,200)}<span class="grow"><h3 class="clip">${esc(p.name)}</h3><span class="muted small num">${num(p.tracks.length)} трек</span></span></a>`).join(''):empty('list','Плейлист әлі жоқ','Бірінші плейлистіңізді жасап, ұнаған әндерді жинаңыз.',`<button class="btn" data-act="newPl">${ic('plus')}Жаңа плейлист</button>`)}`;
}
function plPage(id){
 const p=playlists.find(x=>x.id===id);if(!p){location.replace('#/playlists');return}
 view.innerHTML=`${back()}<h1>${esc(p.name)}</h1><p class="muted num">${num(p.tracks.length)} трек</p>
 <div class="row" style="margin:16px 0;flex-wrap:wrap">${p.tracks.length?`<button class="btn" data-act="playPl" data-id="${p.id}">${ic('play')}Тыңдау</button>`:''}<button class="btn quiet" data-act="renamePl" data-id="${p.id}">Атын өзгерту</button><button class="btn danger" data-act="delPl" data-id="${p.id}">Плейлистті өшіру</button></div>
 ${p.tracks.length?tracks(p.tracks,{remove:p.id}):empty('add','Плейлист бос','Ән табыңыз да, жанындағы «плейлистке қосу» белгісін басыңыз.','<a class="btn" href="#/">Ән іздеу</a>')}`;paint();
}
function likedPage(){view.innerHTML=`<h1>Сүйікті әндер</h1><div style="margin-top:16px">${liked.length?tracks(liked):empty('heartO','Сүйікті ән әлі жоқ','Плеерде жүрекшені бассаңыз, ән осында сақталады.','<a class="btn" href="#/">Ән іздеу</a>')}</div>`;paint()}
function reviewsPage(){
 const l=Object.values(reviews).sort((a,b)=>b.at-a.at);
 view.innerHTML=`<h1>Рецензиялар</h1><div style="margin-top:16px">${l.length?l.map(r=>`<a class="item" href="#/album/${r.album.id}" style="text-decoration:none;align-items:flex-start">${img(r.album.art,200)}<span class="grow"><h3>${esc(r.album.name)}</h3><span class="small muted" style="display:block">${esc(r.album.artist)}, ${date(r.at)}</span><span style="display:block;margin-top:4px">${stars(r.rating)}</span>${r.text?`<span style="display:block;margin-top:4px;white-space:pre-line">${esc(r.text)}</span>`:''}</span></a>`).join(''):empty('review','Рецензия әлі жоқ','Альбомды ашып, жұлдыз қойыңыз.','<a class="btn" href="#/">Альбом іздеу</a>')}</div>`;
}
let draft=null;
async function editor(id){
 if(page?.album.id!=id&&!reviews[id]){location.replace('#/album/'+id);return}
 const r=reviews[id],a=page?.album.id==id?page.album:r.album;draft={id,album:a,rating:draft?.id===id&&draft.rating||r?.rating||0,text:r?.text||''};
 view.innerHTML=`${back()}<h1>Рецензия жазу</h1><div class="row" style="margin:16px 0;gap:12px">${img(a.art,100).replace('<img','<img style="width:64px;height:64px;border-radius:10px"')}<div class="grow"><b style="font-weight:500">${esc(a.name)}</b><p class="muted small">${esc(a.artist)}</p></div></div>
 <h3 class="center">Сіздің бағаңыз</h3><div id="rate">${starInput(draft.rating)}</div>
 <label for="text" style="display:block;margin:16px 0 8px;font-weight:500">Пікіріңіз (міндетті емес)</label><textarea id="text" maxlength="500">${esc(draft.text)}</textarea><p class="small muted num" style="text-align:right" id="count">${draft.text.length} / 500</p>
 <p class="small muted center" id="need" ${draft.rating?'hidden':''}>Сақтау үшін алдымен жұлдыз қойыңыз</p>
 <button class="btn" id="save" data-act="saveReview" style="width:100%;margin-top:8px" ${draft.rating?'':'disabled'}>Рецензияны сақтау</button>${r?`<button class="btn danger" data-act="delReview" style="width:100%;margin-top:8px">Рецензияны өшіру</button>`:''}`;
}
function kuiPage(){
 view.innerHTML=`${back()}<h1>Күй тарихы</h1><p class="muted" style="margin-top:8px">Әр деректің көзі соңында көрсетілген.</p>${kui.length?kui.map((k,i)=>`<details class="panel" ${i?'':'open'}><summary><span class="grow"><h3>${esc(k.full||k.name)}</h3><span class="muted small">${esc([k.years,k.place].filter(Boolean).join(', '))}</span></span>${ic('down')}</summary><div class="read"><p style="margin-top:8px">${esc(k.about)}</p>${k.stories.map(s=>`<div class="story"><h3>«${esc(s.title)}»</h3><p>${esc(s.text)}</p></div>`).join('')}<p class="small muted" style="margin-top:16px">Дереккөз: ${esc(k.sources.join('; '))}</p></div></details>`).join(''):fail()}`;
}
const TABS=[['','home','Басты бет'],['liked','heartO','Сүйікті'],['playlists','list','Плейлист'],['reviews','review','Рецензия']];
const route=()=>location.hash.replace(/^#\/?/,'').split('/');
const TITLES={'':'Әуен каталогы',liked:'Сүйікті әндер',playlists:'Плейлисттер',playlist:'Плейлист',reviews:'Рецензиялар',review:'Рецензия жазу',album:'Альбом',artist:'Орындаушы',kui:'Күй тарихы'};
const scrolls=new Map;let last=null;
function render(focus=true){
 const[r,id]=route();if(last!==null)scrolls.set(last,scrollY);last=location.hash;lists.clear();
 ({'':home,liked:likedPage,playlists:plList,playlist:()=>plPage(id),reviews:reviewsPage,review:()=>editor(id),album:()=>album(id),artist:()=>artist(id),kui:kuiPage}[r]||home)();
 document.title=(TITLES[r]&&r?TITLES[r]+' – ':'')+'Әуен каталогы';
 const tab={playlist:'playlists',review:'reviews'}[r]??(TABS.some(t=>t[0]===r)?r:'');
 $('#nav').innerHTML=TABS.map(([h,i,n])=>`<a href="#/${h}" ${h===tab?'aria-current="page"':''}><span>${ic(i)}</span>${n}</a>`).join('');
 scrollTo(0,r===''||TABS.some(t=>t[0]===r)?scrolls.get(location.hash)||0:0);if(focus)view.focus({preventScroll:true});
}
addEventListener('hashchange',()=>{if(sheet.open)sheet.close();render()});

/* ---------- Плеердің көрінісі ---------- */
function paint(full){
 const t=cur(),on=!!t&&!audio.paused&&!S.error;document.body.classList.toggle('playing',on&&!S.loading);
 for(const el of document.querySelectorAll('.track'))el.classList.toggle('on',!!t&&el.dataset.id===String(t.id));
 for(const el of document.querySelectorAll('.wave [data-mode]')){if(el.dataset.mode)el.setAttribute('aria-pressed',el.dataset.mode===S.wave);else{const p=on&&S.wave;el.innerHTML=ic(p?'pause':'play');el.setAttribute('aria-label',p?'Кідірту':'«Менің толқынымды» қосу')}}
 const w=$('#waveNow');if(w)w.textContent=S.wave&&t?`${t.name}, ${t.artist}`:'Талғамыңызға қарай бітпейтін музыка';
 const ab=$('[data-act=playAlbum]');if(ab&&!ab.disabled&&page){const p=on&&page.tracks.some(x=>x.id===t.id);ab.innerHTML=ic(p?'pause':'play')+`<span>${p?'Кідірту':'Үзіндіні тыңдау'}</span>`}
 const m=$('#mini');m.hidden=!t;if(!t)return;
 const msg=S.error?(navigator.onLine?'Үзінді ашылмады. Қайталап басыңыз':'Интернет жоқ'):S.loading?'Жүктеліп жатыр':t.artist;
 if(full||m.dataset.id!==String(t.id)){m.dataset.id=t.id;m.innerHTML=`<button class="open" data-act="openPlayer" aria-label="Плеерді ашу"><span class="disc">${t.art?`<img src="${esc(art(t.art,100))}" alt="">`:''}</span><span class="grow"><b class="clip">${esc(t.name)}</b><span class="small clip" style="display:block" id="mMsg"></span></span></button><button class="icon" data-act="toggle" id="mPlay"></button><button class="icon" data-act="next" aria-label="Келесі ән">${ic('next')}</button><button class="icon" data-act="stop" aria-label="Плеерді жабу">${ic('close')}</button><i></i>`;if(!$('#player').hidden)playerView()}
 $('#mMsg').textContent=msg;
 for(const b of[$('#mPlay'),$('#pPlay')])if(b){b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',on?'Кідірту':'Ойнату')}
 const pm=$('#pMsg');if(pm)pm.textContent=S.error||S.loading?msg:'';
 tick();
}
function playerView(){
 const t=cur(),p=$('#player');if(!t)return;
 p.innerHTML=`<div class="in"><div class="row"><button class="icon" data-act="closePlayer" aria-label="Плеерді жию" style="margin-left:-12px">${ic('down')}</button><span class="grow center muted">${S.wave?'Менің толқыным':'Ойнап тұр'}</span><span style="width:44px"></span></div>
 <div class="disc">${t.art?`<img src="${esc(art(t.art,600))}" alt="">`:''}</div>
 <div class="row"><div class="grow"><h2 style="font-size:22px;line-height:28px">${esc(t.name)}</h2><a class="muted" href="#/artist/${t.artistId}" data-act="leave">${esc(t.artist)}</a></div><button class="icon" data-act="like" aria-pressed="${isLiked(t.id)}" aria-label="Сүйіктіге қосу">${ic(isLiked(t.id)?'heart':'heartO')}</button><button class="icon" data-act="addCur" aria-label="Плейлистке қосу">${ic('add')}</button></div>
 <p class="small muted" id="pMsg" role="status" style="min-height:18px"></p>
 <input type="range" id="seek" min="0" max="30" step="0.1" value="0" aria-label="Ән орны"><div class="row small muted num"><span id="tNow">0:00</span><span class="grow"></span><span id="tAll">0:30</span></div>
 <div class="ctrl"><button class="icon" data-act="shuffle" aria-pressed="${S.shuffle}" aria-label="Араластыру" ${S.wave?'hidden':''}>${ic('shuffle')}</button><button class="icon" data-act="prev" aria-label="Алдыңғы ән">${ic('prev')}</button><button class="main" data-act="toggle" id="pPlay"></button><button class="icon" data-act="next" aria-label="Келесі ән">${ic('next')}</button><button class="icon" data-act="repeat" aria-pressed="${S.repeat}" aria-label="Қайталау">${ic('repeat')}</button></div>
 <div class="row" style="justify-content:center;margin-top:8px"><button class="btn quiet" data-act="b5">5 с артқа</button><button class="btn quiet" data-act="f5">5 с алға</button></div>
 ${t.albumId?`<p class="center" style="margin-top:16px"><a class="link" style="display:inline-flex;align-items:center" href="#/album/${t.albumId}" data-act="leave">Альбомды ашу</a></p>`:''}</div>`;
 const r=$('#seek');r.addEventListener('input',()=>{r.dataset.drag=1;$('#tNow').textContent=time(r.value);r.style.setProperty('--p',r.value/r.max*100+'%')});r.addEventListener('change',()=>{delete r.dataset.drag;audio.currentTime=+r.value});
 paint();
}
let opener=null;
function openPlayer(){opener=document.activeElement;const p=$('#player');p.hidden=false;for(const e of[view,$('#dock')])e.inert=true;document.body.style.overflow='hidden';playerView();$('[data-act=closePlayer]').focus({preventScroll:true})}
function closePlayer(){const p=$('#player');if(p.hidden)return;p.hidden=true;p.innerHTML='';for(const e of[view,$('#dock')])e.inert=false;document.body.style.overflow='';$('#mini .open')?.focus({preventScroll:true})}

/* ---------- Терезелер ---------- */
const sheet=$('#sheet');sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
function open(html){sheet.innerHTML=`<div class="stack">${html}</div>`;if(!sheet.open)sheet.showModal()}
let target=null;
function pickSheet(t){target=t;if(!playlists.length)return nameSheet('Жаңа плейлист','',null);
 open(`<div class="row"><div class="grow"><h2>Плейлистке қосу</h2><p class="small muted clip">${esc(t.name)}</p></div><button class="icon" data-act="closeSheet" aria-label="Жабу">${ic('close')}</button></div><div>${playlists.map(p=>{const h=p.tracks.some(x=>x.id===t.id);return`<button class="pick" data-act="pick" data-id="${p.id}" aria-pressed="${h}"><span class="grow"><span class="clip" style="display:block;font-weight:500">${esc(p.name)}</span><span class="small muted num">${num(p.tracks.length)} трек</span></span>${ic(h?'check':'plus')}</button>`}).join('')}</div><button class="btn quiet" data-act="newPlFor">Жаңа плейлист</button>`)}
function nameSheet(title,val,id){open(`<h2>${title}</h2><form id="nameForm" data-id="${id||''}" class="stack"><label>Плейлист аты<input class="input" id="plName" maxlength="40" value="${esc(val)}" style="margin-top:8px" autocomplete="off"></label><p class="small" id="nameErr" role="alert" style="color:var(--error)" hidden>Плейлистке ат жазыңыз</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn quiet" data-act="closeSheet">Бас тарту</button><button class="btn">${id?'Атын сақтау':'Плейлист жасау'}</button></div></form>`);$('#plName').focus()}
sheet.addEventListener('submit',e=>{e.preventDefault();const n=$('#plName').value.trim(),id=e.target.dataset.id;if(!n){$('#nameErr').hidden=false;$('#plName').focus();return}
 if(id)playlists.find(p=>p.id===id).name=n;else playlists=[{id:Date.now().toString(36),name:n,tracks:target?[slim(target)]:[]},...playlists];
 if(db.set('playlists',playlists))toast(id?'Аты өзгерді':target?`«${n}» жасалып, ән қосылды`:`«${n}» жасалды`);target=null;sheet.close();if(route()[0].startsWith('playlist'))render(false)});
function ask(title,body,label,act,id=''){open(`<h2>${title}</h2><p class="muted">${body}</p><div class="row" style="justify-content:flex-end"><button class="btn quiet" data-act="closeSheet">Бас тарту</button><button class="btn" data-act="${act}" data-id="${id}">${label}</button></div>`)}
const from=b=>lists.get(b.dataset.list)?.find(t=>String(t.id)===b.dataset.id);

/* ---------- Әрекеттер ---------- */
const A={
 play:b=>start(lists.get(b.dataset.list),from(b).id),toggle,next:()=>go(1),prev:()=>go(-1),stop,openPlayer,closePlayer,b5:()=>seek(-5),f5:()=>seek(5),
 leave:()=>closePlayer(),back:()=>history.length>1&&last!==first?history.back():location.hash='#/',retry:()=>render(false),
 clear(){query='';found=null;searchNo++;$('#q').value='';$('#clear').hidden=true;$('#q').focus();showHome()},
 theme(b){setTheme(isDark()?'light':'dark',true);b.innerHTML=ic(isDark()?'sun':'moon');b.setAttribute('aria-label',isDark()?'Ашық тақырып':'Қараңғы тақырып');waveInit()},
 filter(b){filter=b.dataset.v;showFound();$(`[data-v=${filter}]`).focus({preventScroll:true})},wave:b=>wave(b.dataset.mode||S.wave||'you'),
 playAlbum(){page.tracks.some(t=>t.id===cur()?.id)?toggle():start(page.tracks)},playPl:b=>start(playlists.find(p=>p.id===b.dataset.id).tracks),
 like(b){const t=cur();if(isLiked(t.id)){liked=liked.filter(x=>x.id!==t.id);toast('Сүйіктіден алынды')}else{liked=[slim(t),...liked];toast('Сүйіктіге қосылды')}db.set('liked',liked);b.setAttribute('aria-pressed',isLiked(t.id));b.innerHTML=ic(isLiked(t.id)?'heart':'heartO');if(route()[0]==='liked')likedPage()},
 shuffle(b){S.shuffle=!S.shuffle;const t=cur();S.queue=S.shuffle?[t,...mix(S.base.filter(x=>x.id!==t.id))]:S.base;S.i=S.queue.findIndex(x=>x.id===t.id);b.setAttribute('aria-pressed',S.shuffle);toast(S.shuffle?'Әндер араласты':'Бастапқы реті қайтты')},
 repeat(b){S.repeat=!S.repeat;b.setAttribute('aria-pressed',S.repeat);toast(S.repeat?'Осы ән қайталанады':'Қайталау өшті')},
 addTo:b=>pickSheet(from(b)),addCur:()=>pickSheet(cur()),closeSheet(){target=null;sheet.close()},
 newPl(){target=null;nameSheet('Жаңа плейлист','',null)},newPlFor:()=>nameSheet('Жаңа плейлист','',null),
 pick(b){const p=playlists.find(x=>x.id===b.dataset.id),h=p.tracks.some(t=>t.id===target.id);p.tracks=h?p.tracks.filter(t=>t.id!==target.id):[...p.tracks,slim(target)];if(db.set('playlists',playlists))toast(h?`«${p.name}» ішінен алынды`:`«${p.name}» ішіне қосылды`);pickSheet(target);$(`[data-act=pick][data-id="${p.id}"]`)?.focus()},
 unlist(b){const p=playlists.find(x=>x.id===b.dataset.pl);p.tracks=p.tracks.filter(t=>String(t.id)!==b.dataset.id);db.set('playlists',playlists);toast('Плейлисттен алынды');render()},
 renamePl:b=>nameSheet('Атын өзгерту',playlists.find(p=>p.id===b.dataset.id).name,b.dataset.id),
 delPl:b=>ask('Плейлист өшсін бе?','Қайтару мүмкін емес. Әндердің өзі каталогта қалады.','Плейлистті өшіру','delPlYes',b.dataset.id),
 delPlYes(b){playlists=playlists.filter(p=>p.id!==b.dataset.id);db.set('playlists',playlists);sheet.close();location.replace('#/playlists');toast('Плейлист өшті')},
 rate(b){const n=+b.dataset.n;if(route()[0]==='album'){draft={id:route()[1],rating:n};location.hash='#/review/'+draft.id;return}draft.rating=n;$('#rate').innerHTML=starInput(n);$(`#rate [data-n="${n}"]`).focus();$('#save').disabled=false;$('#need').hidden=true},
 saveReview(){const{id,name,artist,artistId,art:a}=draft.album;reviews[id]={album:{id,name,artist,artistId,art:a},rating:draft.rating,text:$('#text').value.trim(),at:Date.now()};if(!db.set('reviews',reviews))return;draft=null;toast('Рецензия сақталды');A.back()},
 delReview:()=>ask('Рецензия өшсін бе?','Баға мен пікір жойылады, қайтару мүмкін емес.','Рецензияны өшіру','delReviewYes'),
 delReviewYes(){delete reviews[draft.id];db.set('reviews',reviews);draft=null;sheet.close();toast('Рецензия өшті');A.back()},
 async install(){if(installEvt){installEvt.prompt();await installEvt.userChoice;installEvt=null;return}
  open(`<h2>Экранға қосу</h2><ol class="steps"><li>Осы бетті Safari-де ашыңыз.</li><li>«Бөлісу» белгісін басыңыз (${ic('share').replace('<svg','<svg style="display:inline;vertical-align:-6px"')}).</li><li>«На экран «Домой»» дегенді таңдаңыз.</li></ol><button class="btn" data-act="closeSheet">Түсіндім</button>`)}
};
document.addEventListener('click',e=>{
 if(e.target.closest('#nav a[href="#/"]')&&route()[0]===''){e.preventDefault();query='';found=null;searchNo++;home();scrollTo(0,0);return}
 const b=e.target.closest('[data-act]');if(b&&!b.disabled)A[b.dataset.act]?.(b)});
document.addEventListener('input',e=>{
 if(e.target.id==='q'){query=e.target.value;$('#clear').hidden=!query;clearTimeout(deb);searchNo++;if(!query.trim()){found=null;showHome()}else deb=setTimeout(search,500)}
 if(e.target.id==='text')$('#count').textContent=e.target.value.length+' / 500';
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='q'){clearTimeout(deb);search();e.target.blur()}if(e.key==='Escape'&&!sheet.open)closePlayer()});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.visibility='hidden'},true);

/* ---------- Дала толқыны ---------- */
let raf=0,phase=0,swell=.55;
function waveInit(){
 cancelAnimationFrame(raf);const c=$('.wave canvas');if(!c)return;const x=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;x.scale(d,d);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,sun=isDark()?'255,217,160':'255,255,255',T=Math.PI*2;let t0=0;
 const draw=()=>{x.clearRect(0,0,w,h);const g=h*(.34+.1*swell),r=x.createRadialGradient(w/2,h*.29,0,w/2,h*.29,g);r.addColorStop(0,`rgba(${sun},.6)`);r.addColorStop(1,`rgba(${sun},0)`);x.fillStyle=r;x.fillRect(0,0,w,h);
  ['#B06F86','#7D4F7C','#55437B','#372F63'].forEach((col,l)=>{const top=h*(.5+.075*l),a=h*(.055-.008*l)*swell;x.fillStyle=col;x.beginPath();x.moveTo(0,h);for(let i=0;i<=48;i++){const t=i/48;x.lineTo(w*t,top+a*(Math.sin(T*(t*(.9+.25*l)-phase*(l+1)+l*.37))+.35*Math.sin(T*(t*2.3+phase*2+l*.6))))}x.lineTo(w,h);x.fill()})};
 const loop=t=>{if(!c.isConnected)return;const on=S.wave&&document.body.classList.contains('playing')&&!still,dt=t0?Math.min(t-t0,50):0;t0=t;const goal=on?1:.55;if(on||Math.abs(swell-goal)>.01){if(on)phase=(phase+dt/12000)%1;swell+=(goal-swell)*Math.min(1,dt/300);draw()}raf=requestAnimationFrame(loop)};
 draw();raf=requestAnimationFrame(loop);
}
let rw;addEventListener('resize',()=>{clearTimeout(rw);rw=setTimeout(waveInit,150)});
const net=()=>$('#offline').hidden=navigator.onLine;addEventListener('online',net);addEventListener('offline',net);

/* ---------- Іске қосу ---------- */
const first=location.hash;
setTheme(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));net();
Promise.allSettled(['catalog.json','kui.json'].map(f=>fetch(f).then(r=>r.json()))).then(([c,k])=>{if(c.value)catalog=c.value;if(k.value)kui=k.value;render(false)});
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
