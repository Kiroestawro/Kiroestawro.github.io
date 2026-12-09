(function(){
  document.documentElement.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* mobile menu */
  var nav=document.querySelector('.nav'),mb=document.querySelector('.menu-btn');
  if(nav&&mb){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)})}

  /* aircraft radar demo */
  var data=[{a:25,r:130,n:'DEMO101',i:'Boeing 737 · 31,000 ft · heading west'},{a:130,r:90,n:'DEMO204',i:'Airbus A320 · 24,000 ft · heading north'},{a:215,r:150,n:'DEMO317',i:'Embraer E175 · 12,000 ft · descending'},{a:310,r:70,n:'DEMO442',i:'Cessna 172 · 4,500 ft · heading east'}];
  var NS='http://www.w3.org/2000/svg',g=document.getElementById('blips'),arm=document.getElementById('arm'),ro=document.getElementById('ro'),cur=-1,timer;
  if(g&&arm&&ro){
    data.forEach(function(d,k){var t=d.a*Math.PI/180,c=document.createElementNS(NS,'circle');
      c.setAttribute('cx',200+d.r*Math.sin(t));c.setAttribute('cy',200-d.r*Math.cos(t));c.setAttribute('r',10);c.setAttribute('class','blip');
      c.setAttribute('tabindex','0');c.setAttribute('role','button');c.setAttribute('aria-label','Point at '+d.n);
      c.addEventListener('click',function(){aim(k);restart()});
      c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();aim(k);restart()}});g.appendChild(c)});
    var aim=function(k){cur=k;arm.style.transition=reduce?'none':'transform 1.2s cubic-bezier(.5,0,.2,1)';arm.style.transform='rotate('+data[k].a+'deg)';ro.innerHTML='<strong>'+data[k].n+'</strong> (demo data) · bearing '+data[k].a+'°<br>'+data[k].i};
    var restart=function(){clearInterval(timer);if(!reduce)timer=setInterval(function(){aim((cur+1)%data.length)},4000)};
    aim(0);restart();
  }

  /* project filters */
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute('data-f');
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    document.querySelectorAll('.cards .card').forEach(function(c){c.hidden=f!=='all'&&(' '+c.getAttribute('data-cat')+' ').indexOf(' '+f+' ')<0});
  })});

  /* copy email */
  document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){
    if(!navigator.clipboard)return;
    navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function(){var t=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=t},1600)});
  })});

  /* lightbox */
  var dlg=document.getElementById('lb');
  if(dlg&&dlg.showModal){
    var li=dlg.querySelector('img'),lc=dlg.querySelector('p');
    document.addEventListener('click',function(e){
      var b=e.target.closest('.zoom');
      if(b){var im=b.querySelector('img');li.src=im.currentSrc||im.src;li.alt=im.alt;lc.textContent=b.getAttribute('data-cap')||im.alt;dlg.showModal();return}
      if(e.target===dlg||e.target.closest('.lb-close'))dlg.close();
    });
  }
  if(reduce){document.querySelectorAll('video').forEach(function(v){v.removeAttribute('autoplay');v.pause()})}
})();
