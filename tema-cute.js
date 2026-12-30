(function(){
var css=`
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap');
:root{--bg:#FFF7FB;--panel:#FFFFFF;--ink:#4B3A66;--muted:#5C4D75;--line:#EBDDF3;--brand:#5B32B4;--safe:#4FB8A0;--gold:#FFD98E;--pink:#FF9EC4;--soft:#F3EAFF;--pop:#D9C6F5;--c1:#FFE1EE;--c2:#DFF5EC;--c3:#FFF0CF;--c4:#E2EEFF;
--head:'Fredoka',system-ui,sans-serif;--body:'Nunito',system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#231D35;--panel:#2E2745;--ink:#F6EEFF;--muted:#C3B6DA;--line:#453B62;--brand:#C3ABFF;--safe:#8FE0CB;--gold:#F4CE80;--pink:#F59BC0;--soft:#3A3157;--pop:#15111F;--c1:#43283F;--c2:#223F42;--c3:#44392F;--c4:#293558}}
:root[data-theme="dark"]{--bg:#231D35;--panel:#2E2745;--ink:#F6EEFF;--muted:#C3B6DA;--line:#453B62;--brand:#C3ABFF;--safe:#8FE0CB;--gold:#F4CE80;--pink:#F59BC0;--soft:#3A3157;--pop:#15111F;--c1:#43283F;--c2:#223F42;--c3:#44392F;--c4:#293558}
body{background:var(--bg) radial-gradient(var(--line) 2px,transparent 2px) 0 0/34px 34px;overflow-x:hidden}
.band{background:linear-gradient(120deg,var(--c1),var(--c4),var(--c2),var(--c1));background-size:300% 300%;animation:flow 16s ease infinite;border-radius:0 0 50% 50%/0 0 48px 48px}
.logo,.hero .hi,header.top nav,#theme,.btn,.contact a,.card,.dur,.medal,.tags span{border:2px solid var(--line)}
.logo{background:var(--c3);color:var(--ink);box-shadow:0 5px 0 var(--pop)}
header.top nav{box-shadow:0 6px 0 var(--pop)}
.hero .hi{background:var(--c1);color:var(--ink);box-shadow:0 4px 0 var(--pop)}
.photo{border:8px solid var(--panel);box-shadow:0 0 0 4px var(--pink),0 22px 40px -18px var(--brand);transform:none;animation:blob 9s ease-in-out infinite,float 5s ease-in-out infinite}
.btn,.contact a{box-shadow:0 6px 0 var(--pop)}
.btn:hover,.contact a:hover{box-shadow:0 10px 0 var(--pop);transform:translateY(-4px);animation:jelly .6s}
.btn.primary{background:var(--brand)!important;color:var(--bg)!important;border-color:var(--brand)}
h2{text-transform:none}
h2::after{background:var(--pink);opacity:.4}
section.alt{background:var(--soft);border:0}
section.dk,section.dk.contact{--bg:inherit;--panel:inherit;--ink:inherit;--muted:inherit;--line:inherit;--soft:inherit;--brand:inherit;--pop:inherit;background:var(--c4) radial-gradient(var(--panel) 3px,transparent 3px) 0 0/40px 40px;color:var(--ink)}
#proyek.dk{background-color:var(--c2)}
.card,section.alt .card,section.dk .card{background:var(--panel);border:2px solid var(--line);border-radius:30px;box-shadow:0 10px 0 var(--pop);overflow:visible;position:relative;animation:sway 6s ease-in-out infinite;transform-style:preserve-3d}
.card:nth-child(2){animation-delay:-2s}.card:nth-child(3){animation-delay:-4s}
.card:hover{box-shadow:0 22px 30px -8px var(--pop);animation-play-state:paused;z-index:2}
.card::before{content:"";position:absolute;top:-13px;left:50%;width:96px;height:26px;margin-left:-48px;rotate:-4deg;z-index:1;background:repeating-linear-gradient(45deg,var(--pink) 0 8px,var(--c1) 8px 16px);opacity:.85;border-radius:4px}
.card .ph,section.dk .card .ph{border:0;border-radius:28px 28px 0 0}
.card .ph img{transition:scale .5s}.card:hover .ph img{scale:1.1}
.card .ph{overflow:hidden}
.award .body,.cert .body{border-top-color:var(--gold)}
.cert .body{border-top-color:var(--safe)}
.medal,.dur{background:var(--gold);color:#4B3000;animation:float 3s ease-in-out infinite}
.shots .ph,.gallery .ph{border:6px solid var(--panel);border-radius:24px;box-shadow:0 8px 0 var(--pop);transition:scale .3s,rotate .3s}
.shots .ph:hover,.gallery .ph:hover{scale:1.05;rotate:2deg;z-index:2}
.gallery figure{animation:sway 5s ease-in-out infinite}.gallery figure:nth-child(2){animation-delay:-1.7s}.gallery figure:nth-child(3){animation-delay:-3.4s}
.skill,.skill:nth-child(n){background:var(--c1);border:2px solid var(--line);border-radius:40% 60% 55% 45%/25% 25% 30% 30%;box-shadow:0 10px 0 var(--pop);animation:float 4s ease-in-out infinite}
.skill:nth-child(2){background:var(--c4);animation-delay:-1s}.skill:nth-child(3){background:var(--c3);animation-delay:-2s}.skill:nth-child(4){background:var(--c2);animation-delay:-3s}
.skill:hover{animation:jelly .7s}
.skill h3,.skill p{color:var(--ink)}
footer{background:var(--soft);color:var(--muted)}
.bit{position:fixed;pointer-events:none;z-index:20;color:var(--pink)}
.job .role,.org .role{color:var(--brand);font-size:1.15rem;font-weight:700}
.gallery .ph:hover{scale:1;rotate:0deg}
.gallery figure{transition:scale .3s}
.gallery figure:hover{scale:1.04;animation-play-state:paused;position:relative;z-index:2}
.gallery figcaption{position:relative;z-index:3;margin-top:20px;color:var(--ink);font-size:1rem;font-weight:700}
@keyframes flow{50%{background-position:100% 50%}}
@keyframes float{50%{translate:0 -10px}}
@keyframes sway{0%,100%{rotate:-1.4deg}50%{rotate:1.4deg;translate:0 -7px}}
@keyframes blob{0%,100%{border-radius:42% 58% 52% 48%/48% 44% 56% 52%}50%{border-radius:58% 42% 40% 60%/55% 58% 42% 45%}}
@keyframes jelly{30%{scale:1.1 .9}50%{scale:.93 1.07}70%{scale:1.03 .97}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;

/* muncul memantul saat discroll */
var io=new IntersectionObserver(function(list){list.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);e.target.style.opacity='';
  e.target.animate([{opacity:0,scale:.6},{opacity:1,scale:1.06,offset:.7},{opacity:1,scale:1}],{duration:700,easing:'ease-out'});
})},{threshold:.15});
document.querySelectorAll('h2,.card,.shots .ph,.gallery figure,.skill').forEach(function(el){el.style.opacity=0;io.observe(el)});

/* kartu miring 3D mengikuti kursor */
document.querySelectorAll('.card').forEach(function(c){
  c.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse')return;
    var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform='perspective(700px) rotateY('+x*14+'deg) rotateX('+-y*14+'deg) translateY(-8px)';
  });
  c.addEventListener('pointerleave',function(){c.style.transform=''});
});

/* taburan hati dan bintang saat klik */
document.addEventListener('click',function(e){
  if(!e.clientX&&!e.clientY)return;
  for(var i=0;i<8;i++){
    var b=document.createElement('span');b.className='bit';b.textContent=['♥','✿','★'][i%3];
    b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';document.body.appendChild(b);
    var a=i/8*6.28;
    b.animate([{translate:'0 0',opacity:1},{translate:Math.cos(a)*60+'px '+Math.sin(a)*60+'px',rotate:'180deg',opacity:0}],{duration:700,easing:'ease-out'}).onfinish=function(){this.effect.target.remove()};
  }
});
})();
