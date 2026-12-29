(function(){
  var nav=document.getElementById('nav'),btn=document.getElementById('menuBtn');
  window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>8)},{passive:true});
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')})});

  mover();

  // WhatsApp fijo en celular: se guarda mientras ya hay un botón de contacto a la vista
  var wa=document.querySelector('.wa-fijo');
  if(wa&&'IntersectionObserver' in window){
    var cerca=new Set(),obs=new IntersectionObserver(function(es){
      es.forEach(function(e){cerca[e.isIntersecting?'add':'delete'](e.target)});
      wa.classList.toggle('guardado',cerca.size>0);
    });
    document.querySelectorAll('.hero .ctas,.contact .ctas').forEach(function(x){obs.observe(x)});
  }

  var cruce=document.getElementById('cruce');
  if(cruce)cruce.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    cruce.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var fila=b.closest('tr'),col=cruce.querySelectorAll('thead tr>*')[b.closest('td').cellIndex];
    document.getElementById('cruce-c').textContent=fila.querySelector('th').textContent+' + '+col.textContent;
    document.getElementById('cruce-t2').textContent=b.dataset.t;
    repetir(document.getElementById('cruce-r'));
  });

  var s=document.getElementById('q-stage');
  if(!s)return;
  var R={
    'operar':['Programas de mentoría empresarial','Operamos el programa completo y te reportamos el avance de cada empresa atendida.','servicios.html#mentorias','Ver el servicio'],
    'disenar':['Diseño de modelos y rutas formativas','Creamos la metodología, el currículo y el material de tu programa, listos para transferir.','servicios.html#modelos','Ver el servicio'],
    'digital':['Plataformas y herramientas digitales','Plataformas de formación, diagnósticos en línea y tableros de seguimiento a la medida.','servicios.html#digital','Ver el servicio'],
    'emprendedor':['Próximos programas','Hoy no hay convocatorias abiertas. Escríbenos y te avisamos cuando abra la próxima.','emprendedores.html','Ver próximos programas']
  };
  s.addEventListener('change',function(){
    var r=R[s.value];
    document.getElementById('q-title').textContent=r[0];
    document.getElementById('q-text').textContent=r[1];
    var l=document.getElementById('q-link');l.href=r[2];l.textContent=r[3];
    repetir(document.getElementById('q-result'));
  });

  // Movimiento: solo si la persona no pidió reducirlo. Los estilos están en "v6: movimiento".
  function mover(){
    var quieto=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(quieto||!('IntersectionObserver' in window))return;
    document.querySelectorAll('.chips,.path,.mock,.result,.svc-list,.steps6,.pasos').forEach(function(g){
      [].forEach.call(g.children,function(h,i){h.style.setProperty('--i',i)});
    });

    var ver=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        ver.unobserve(e.target);
        if(e.target.dataset.fin)contar(e.target);else e.target.classList.add('visto');
      });
    },{threshold:.2,rootMargin:'99999px 0px 0px 0px'}); // lo que ya quedó arriba también cuenta como visto
    document.querySelectorAll('main section:not(.hero):not(.page-hero)').forEach(function(x){
      x.querySelectorAll('h2,.art').forEach(function(y){y.classList.add('mov');ver.observe(y)});
      x.querySelectorAll('.svc-list,.steps6,.pasos').forEach(function(y){y.classList.add('fila');ver.observe(y)});
    });
    document.querySelectorAll('.stat b,.bignum,.nums b').forEach(function(n){
      if(/^\d{2,}\+?$/.test(n.textContent)){n.dataset.fin=n.textContent;ver.observe(n)}
    });

    var panel=document.querySelector('.hero-photo');
    if(panel&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      var hero=panel.closest('.hero');
      hero.addEventListener('pointermove',function(e){panel.style.setProperty('--px',(e.clientX/window.innerWidth*2-1).toFixed(2))});
      hero.addEventListener('pointerleave',function(){panel.style.setProperty('--px',0)});
    }
  }
  function repetir(c){c.classList.remove('cambia');void c.offsetWidth;c.classList.add('cambia')}
  function contar(n){
    var fin=n.dataset.fin,tope=parseInt(fin,10),mas=fin.replace(/\d/g,''),t0=null;
    requestAnimationFrame(function paso(t){
      t0=t0||t;
      var p=Math.min((t-t0)/900,1),v=1-Math.pow(1-p,4);
      n.textContent=p<1?Math.round(tope*v)+mas:fin;
      if(p<1)requestAnimationFrame(paso);
    });
  }
})();
