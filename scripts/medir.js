const { chromium } = require('playwright');
const OUT='/Users/waldejunior/atelier-ciclos/case-studies/2026-12-02-pesquisa-web-br/capturas/';
const sites=[['nubank','https://nubank.com.br'],['insider','https://www.insiderstore.com.br'],['osklen','https://www.osklen.com.br'],['natura','https://www.natura.com.br'],['rdstation','https://www.rdstation.com'],['contaazul','https://contaazul.com'],['vtex','https://vtex.com/pt-br'],['tatil','https://tatil.com.br'],['fuerza','https://fuerzastudio.com.br'],['farm','https://www.farmrio.com.br'],['cora','https://www.cora.com.br'],['stone','https://www.stone.com.br'],['gringo','https://www.gringo.com.vc']];
const only=process.argv[2]?process.argv[2].split(','):null;
const measure=()=>{
 const hex=c=>{const m=c.match(/[\d.]+/g);if(!m)return c;if(m.length>3&&+m[3]===0)return 'transparent';return '#'+m.slice(0,3).map(x=>(+x|0).toString(16).padStart(2,'0')).join('')};
 const lum=h=>{if(!h||h[0]!=='#')return null;const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
 const cr=(a,b)=>{const x=lum(a),y=lum(b);if(x==null||y==null)return null;return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};
 const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0};
 const bgOf=e=>{while(e){const b=hex(getComputedStyle(e).backgroundColor);if(b!=='transparent')return b;e=e.parentElement}return '#ffffff'};
 const ty=e=>{if(!e)return null;const s=getComputedStyle(e);return {txt:e.innerText.trim().slice(0,60),ff:s.fontFamily.split(',')[0].replace(/"/g,''),fs:s.fontSize,lh:s.lineHeight,fw:s.fontWeight,ls:s.letterSpacing,color:hex(s.color),top:Math.round(e.getBoundingClientRect().top)}};
 const first=sel=>[...document.querySelectorAll(sel)].find(vis);
 const h1=first('h1'),h2=first('h2');
 const p=[...document.querySelectorAll('p')].filter(vis).sort((a,b)=>b.innerText.length-a.innerText.length)[0];
 const cands=[...document.querySelectorAll('a,button')].filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.top<window.innerHeight*1.2&&e.innerText.trim().length>1&&e.innerText.trim().length<40&&hex(getComputedStyle(e).backgroundColor)!=='transparent'&&r.height>=28}).filter(e=>!/cookie|aceit|rejeit|concord|entendi/i.test(e.innerText));
 const cta=cands.sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return rb.width*rb.height-ra.width*ra.height})[0];
 let ctaD=null;if(cta){const s=getComputedStyle(cta);const r=cta.getBoundingClientRect();const bg=hex(s.backgroundColor),fg=hex(s.color);ctaD={...ty(cta),bg,fg,contrast:cr(fg,bg),w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),radius:s.borderRadius,transition:s.transition.slice(0,60)}}
 const bodyBg=bgOf(p||document.body);const bodyFg=p?hex(getComputedStyle(p).color):hex(getComputedStyle(document.body).color);
 const header=first('header')||first('nav');const hr=header?header.getBoundingClientRect():null;
 const navLinks=header?[...header.querySelectorAll('a,button')].filter(vis).filter(e=>e.innerText.trim().length>1).length:null;
 // container max width
 const mw={};document.querySelectorAll('main *,body > div *').forEach((e,i)=>{if(i>3000)return;const s=getComputedStyle(e);if(s.maxWidth!=='none'&&s.maxWidth.endsWith('px')){mw[s.maxWidth]=(mw[s.maxWidth]||0)+1}});
 const mwTop=Object.entries(mw).filter(([k])=>parseFloat(k)>=900).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const secs=[...document.querySelectorAll('section')].filter(vis).slice(1,3).map(e=>{const s=getComputedStyle(e);return s.paddingTop+'/'+s.paddingBottom});
 const small=[...document.querySelectorAll('a,button')].filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.top<window.innerHeight&&(r.height<44||r.width<44)}).length;
 const allTap=[...document.querySelectorAll('a,button')].filter(vis).filter(e=>e.getBoundingClientRect().top<window.innerHeight).length;
 const txt=document.body.innerText.toLowerCase();
 const cookieEl=[...document.querySelectorAll('div,section,aside,dialog')].filter(vis).find(e=>/cookie/i.test(e.innerText)&&e.innerText.length<1500&&getComputedStyle(e).position.match(/fixed|sticky/));
 const cookieBtns=cookieEl?[...cookieEl.querySelectorAll('button,a')].map(b=>b.innerText.trim()).filter(Boolean).slice(0,6):[];
 let anim=0,trans=0,kf=new Set();document.querySelectorAll('*').forEach((e,i)=>{if(i>4000)return;const s=getComputedStyle(e);if(s.animationName&&s.animationName!=='none'){anim++;kf.add(s.animationName)}if(s.transitionDuration&&s.transitionDuration!=='0s')trans++});
 const libs=['gsap','Lenis','lenis','Swiper','lottie','THREE','ScrollTrigger'].filter(k=>window[k]);
 const fonts=[...new Set([...document.querySelectorAll('h1,h2,h3,p,a,button')].slice(0,300).map(e=>getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g,'')))].slice(0,5);
 return {url:location.href,title:document.title.slice(0,80),h1:ty(h1),h2:ty(h2),body:ty(p),bodyBg,bodyFg,bodyContrast:cr(bodyFg,bodyBg),cta:ctaD,ctaCount:cands.length,ctaLabels:cands.slice(0,5).map(e=>e.innerText.trim().slice(0,30)),headerH:hr?Math.round(hr.height):null,headerPos:header?getComputedStyle(header).position:null,navLinks,maxW:mwTop,secPad:secs,hOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,scrollW:document.documentElement.scrollWidth,clientW:document.documentElement.clientWidth,smallTargetsAboveFold:small+'/'+allTap,cookie:!!cookieEl,cookieBtns,anim,trans,keyframes:[...kf].slice(0,6),libs,fonts,vh:window.innerHeight};
};
(async()=>{const b=await chromium.launch();const res={};
for(const [slug,url] of sites){ if(only&&!only.includes(slug))continue; res[slug]={time:new Date().toISOString()};
 for(const [w,h,mob] of [[1440,900,false],[375,812,true]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,locale:'pt-BR',userAgent:mob?'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1':undefined});
  const pg=await ctx.newPage();
  try{await pg.goto(url,{waitUntil:'domcontentloaded',timeout:45000});await pg.waitForTimeout(6000);
   const m=await pg.evaluate(measure);res[slug][w]=m;
   await pg.screenshot({path:OUT+slug+'-'+w+'.png'});
  }catch(e){res[slug][w]={error:String(e).slice(0,200)}}
  await ctx.close();}
 console.error('done',slug);}
await b.close();require('fs').writeFileSync('res-'+(only?only.join('_'):'all')+'.json',JSON.stringify(res,null,1));})();
