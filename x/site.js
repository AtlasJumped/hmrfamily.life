(function(){
  var host=location.hostname.replace(/^www\./,'');
  var x=new XMLHttpRequest(); x.open('GET','https://hmrfamily.life/x/sites.json',false); try{x.send();}catch(e){}
  var db={sites:{},kinds:{}}; try{db=JSON.parse(x.responseText);}catch(e){}
  var s=db.sites[host]||{t:host,p:'A new site in the elevat.ing family of websites.',k:'fun'};
  var k=db.kinds[s.k]||db.kinds.fun||{sub:'',b:[]};
  window.HMRSITE={db:db,s:s,host:host};
  document.title=s.t+' | '+host;
  var md=document.createElement('meta'); md.name='description'; md.content=s.p; document.head.appendChild(md);
  document.getElementById('f-d').textContent=host;
  document.getElementById('f-t').textContent=s.t;
  document.getElementById('f-p').textContent=s.p;
  document.getElementById('f-sub').textContent=k.sub+'.';
  var ul=document.getElementById('f-b'); (k.b||[]).forEach(function(b){var li=document.createElement('li'); li.textContent=b; ul.appendChild(li);});
  [].forEach.call(document.querySelectorAll('.f-d2'),function(e){e.textContent=host;});
  var ds=document.querySelector('script[src*="hmr-dock.js"]'); if(ds) ds.setAttribute('data-site',host);
})();
(function(){if(document.querySelector('script[src*="hmr-aud.js"]'))return;var a=document.createElement('script');a.src='https://hmrfamily.life/x/hmr-aud.js?v=1';a.defer=true;document.head.appendChild(a);})();

/* elevat.ing family: the ownership caption at the top, and the "who we are" text without HMR or any sale wording. */
(function(){
  var d=document,b=d.body; if(!b) return;
  var host=location.hostname.replace(/^www\./,'');
  /* Leo, recording 2026-11-28T1138: "on all websites, take off this banner". The ownership caption is no longer added. */

  var w=d.querySelector('.f-d2'), p=w&&w.parentNode;
  if(p&&p.tagName==='P'){
    p.textContent='';
    p.appendChild(d.createTextNode(host+' is one of our system of elevating websites: ideas we are testing in the open, built with AI. Part of the '));
    var e=d.createElement('a'); e.href='https://elevat.ing/'; e.textContent='elevat.ing family of websites'; p.appendChild(e);
    p.appendChild(d.createTextNode('.'));
  }
  [].forEach.call(d.querySelectorAll('a[href="https://hmrfamily.life/"]'),function(x){ if(/see all our sites/i.test(x.textContent)) x.href='https://elevat.ing/'; });
})();

/* Fennsmash placeholder: sites in sites.json "game" are not ready yet, so instead of an idea page they say so and offer the Fennsmash game.
   One shared build. To bring a site back to its idea page, remove its name from "game" in sites.json. */
(function(){
  /* Leo, Dec 5 2026 17:26: only ilovedogs.dog, elevat.ing, universemodel.ai, and humanity.careers are live. Every other site that loads this file shows the placeholder, whether or not it is in the "game" list. */
  var S=window.HMRSITE, d=document; if(!S||!S.db) return;
  if({'ilovedogs.dog':1,'elevat.ing':1,'universemodel.ai':1,'humanity.careers':1}[S.host]) return;
  var GAME='https://claudebomb.com/smash/', t=S.s.t;
  var main=d.getElementById('main'); if(!main) return;
  function el(tag,cls,txt){var e=d.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e;}
  d.documentElement.classList.add('fs-mode');
  d.title=t+': coming in early 2027 | '+S.host;
  var tag=d.querySelector('.hero .tag'); if(tag) tag.textContent='Coming in early 2027';
  var who=[].slice.call(main.querySelectorAll('.idea')).pop();
  var sec=el('section','wrap');
  var a=el('div','idea fs-intro');
  a.appendChild(el('h2',null,'This site is not finished yet'));
  a.appendChild(el('p',null,'We are a very small team, and we are not done with our mission. We are working to have our websites done by early 2027. Until then, here is a game to play.'));
  sec.appendChild(a);
  var g=el('div','idea fs-game');
  g.appendChild(el('h2',null,'Play Fennsmash'));
  g.appendChild(el('p',null,'Fennsmash is a game about tensegrities. Aim, fire and bring each structure down. Every level teaches you where the strength really is.'));
  var box=el('div','fs-frame'); box.setAttribute('role','region'); box.setAttribute('aria-label','Fennsmash game');
  var poster=el('button','fs-poster'); poster.type='button'; poster.setAttribute('aria-label','Start Fennsmash here on this page');
  poster.innerHTML='<svg viewBox="0 0 200 120" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round"><path d="M60 100L120 30M140 100L80 30M100 105L100 22" stroke="currentColor" stroke-width="7"/><path d="M60 100L140 100L100 105ZM80 30L120 30L100 22ZM60 100L80 30M140 100L120 30M100 105L100 22M60 100L100 22M140 100L100 22" stroke="currentColor" stroke-width="1.6" opacity=".55"/></g></svg><span>Start Fennsmash</span>';
  box.appendChild(poster);
  g.appendChild(box);
  var row=el('p','fs-row');
  var full=el('button','btn primary','Play full screen'); full.type='button';
  var tab=el('a','btn','Open in a new tab'); tab.href=GAME; tab.target='_blank'; tab.rel='noopener';
  row.appendChild(full); row.appendChild(tab); g.appendChild(row);
  sec.appendChild(g);
  var l=el('div','idea fs-learn');
  l.appendChild(el('h2',null,'What is a tensegrity?'));
  var ul=el('ul');
  ['A tensegrity is a structure that holds its shape by balance: stiff struts push outward, and a web of cables pulls inward.',
   'The struts barely touch each other. The pulling web holds them in place, so a pull in one spot is felt by the whole shape.',
   'In the HMR model, your body works this way too: bones act as struts, and connective tissue (often called fascia) is the pulling web. We call people biotensegrities.',
   'In Fennsmash, cables only pull and struts only push. Cut the right cables or snap the right struts and the whole thing falls.'
  ].forEach(function(x){ul.appendChild(el('li',null,x));});
  l.appendChild(ul);
  l.appendChild(el('p','small','Want to see what '+t+' will become, or help shape it? Use the buttons along the bottom of the page to tell us.'));
  sec.appendChild(l);
  if(who) sec.appendChild(who);
  main.textContent=''; main.appendChild(sec);
  function frame(){var f=d.createElement('iframe'); f.src=GAME; f.title='Fennsmash, a tensegrity demolition game'; f.setAttribute('allow','fullscreen; autoplay'); f.setAttribute('allowfullscreen',''); return f;}
  poster.addEventListener('click',function(){box.textContent=''; box.appendChild(frame()); box.classList.add('on');});
  var ov=null, last=null;
  function close(){ if(!ov) return; ov.remove(); ov=null; d.body.style.overflow=''; if(last) last.focus(); }
  full.addEventListener('click',function(){
    last=full; if(box.classList.contains('on')){box.textContent=''; box.appendChild(poster); box.classList.remove('on');}
    ov=el('div','fs-ov'); ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Fennsmash');
    var x=el('button','fs-x'); x.type='button'; x.setAttribute('aria-label','Close the game'); x.innerHTML='&times;';
    x.addEventListener('click',close);
    var w=el('div','fs-win'); w.appendChild(frame()); ov.appendChild(w); ov.appendChild(x);
    ov.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
    d.body.appendChild(ov); d.body.style.overflow='hidden'; x.focus();
  });
})();
