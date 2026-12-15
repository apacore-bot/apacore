(function(){
  var p=['593','987','379','719'];
  window._WA='https://wa.me/'+p.join('');

  var aiEl=document.getElementById('ai-wa-link');
  if(aiEl) aiEl.href=window._WA+'?text='+encodeURIComponent('Hola APA Core! Quiero saber más sobre el asistente de Trading.');

  function drawLine(el){
    if(!el) return;
    el.classList.remove('drawn');
    void el.getBoundingClientRect();
    requestAnimationFrame(function(){el.classList.add('drawn');});
  }

  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(b){
    b.addEventListener('click',function(){
      chips.forEach(function(x){x.classList.remove('on');});
      ['d-wr','d-sen','d-pnl'].forEach(function(id){document.getElementById(id).classList.remove('on');});
      b.classList.add('on');
      var det=document.getElementById('d-'+b.dataset.d);
      det.classList.add('on');
      drawLine(det.querySelector('.tline'));
      var tl=document.getElementById('tradelist');
      if(tl) tl.classList.remove('on');
    });
  });

  (function(){
    var tradelist=document.getElementById('tradelist');
    var rowsEl=document.getElementById('tradelist-rows');
    var titleEl=document.getElementById('tradelist-title');
    var closeBtn=document.getElementById('tradelist-close');
    if(!tradelist||!rowsEl) return;

    var dirs=['Compra','Venta'];
    var titles={
      ganadas:'Trades ganados — ejemplo (165)',
      perdidas:'Trades perdidos — ejemplo (95)',
      todas:'Todos los trades — ejemplo (260)',
      acumulado:'P&L acumulado, trade a trade — ejemplo (260)',
      tendencia:'Trades de Tendencia — ejemplo (180)',
      rango:'Trades de Rango/Satélite — ejemplo (80)'
    };

    function construirDataset(){
      var TARGET_NET=305.40;
      var grupos=[
        {estrategia:'Tendencia',win:115,loss:65},
        {estrategia:'Rango/Satélite',win:50,loss:30}
      ];
      var rows=[];
      grupos.forEach(function(g){
        for(var i=0;i<g.win;i++) rows.push({estrategia:g.estrategia,win:true,pnl:+(3+Math.random()*13).toFixed(2)});
        for(var i=0;i<g.loss;i++) rows.push({estrategia:g.estrategia,win:false,pnl:-parseFloat((3+Math.random()*19).toFixed(2))});
      });
      var sum=rows.reduce(function(a,r){return a+parseFloat(r.pnl);},0);
      var winRows=rows.filter(function(r){return r.win;});
      var ajustePorFila=(TARGET_NET-sum)/winRows.length;
      winRows.forEach(function(r){r.pnl=parseFloat((parseFloat(r.pnl)+ajustePorFila).toFixed(2));});
      var sumFinal=rows.reduce(function(a,r){return a+parseFloat(r.pnl);},0);
      var restante=parseFloat((TARGET_NET-sumFinal).toFixed(2));
      winRows[winRows.length-1].pnl=parseFloat((winRows[winRows.length-1].pnl+restante).toFixed(2));
      rows.forEach(function(r,i){
        var dia=1+(i%28);
        r.fecha='2026-09-'+(dia<10?'0'+dia:dia);
        r.dir=Math.random()<0.5?dirs[0]:dirs[1];
      });
      rows.sort(function(a,b){return a.fecha<b.fecha?-1:a.fecha>b.fecha?1:0;});
      return rows;
    }

    var DATASET=construirDataset();

    function filtrar(filter){
      if(filter==='ganadas') return DATASET.filter(function(r){return r.win;});
      if(filter==='perdidas') return DATASET.filter(function(r){return !r.win;});
      if(filter==='tendencia') return DATASET.filter(function(r){return r.estrategia==='Tendencia';});
      if(filter==='rango') return DATASET.filter(function(r){return r.estrategia==='Rango/Satélite';});
      return DATASET.slice();
    }

    document.querySelectorAll('.numrow-item[data-filter]').forEach(function(b){
      b.addEventListener('click',function(){
        var filter=b.dataset.filter;
        titleEl.textContent=titles[filter]||'Trades — ejemplo';
        var rows=filtrar(filter);
        var acumulado=filter==='acumulado';
        var saldo=0;
        rowsEl.innerHTML=rows.map(function(r){
          var resClass=r.win?'win':'loss';
          var resTxt=(r.win?'+':'')+'$'+parseFloat(r.pnl).toFixed(2);
          var extra='';
          if(acumulado){
            saldo+=parseFloat(r.pnl);
            extra='<span class="tl-saldo">'+(saldo>=0?'+':'')+'$'+saldo.toFixed(2)+'</span>';
          }
          return '<div class="tl-row"><span>'+r.fecha+'</span><span>'+r.estrategia+'</span><span>'+r.dir+'</span><span class="tl-res '+resClass+'">'+resTxt+'</span>'+extra+'</div>';
        }).join('');
        tradelist.classList.add('on');
        tradelist.scrollIntoView({behavior:'smooth',block:'nearest'});
      });
    });
    if(closeBtn) closeBtn.addEventListener('click',function(){tradelist.classList.remove('on');});
  })();

  var stratData={
    tend:{
      title:'Tendencia — evolución del acierto',
      pts:'0,44 25,40 50,42 75,32 100,34 125,24 150,26 175,20 200,22 225,16 250,18 275,12 300,14',
      w:115,l:65,n:180,
      capas:[
        {t:'Sesgo de fondo',v:'Confirmado en nuestras temporalidades de análisis — misma dirección en el corto y el largo plazo'},
        {t:'Posición vs. VWAP',v:'62% del tiempo por encima del promedio del día — los compradores vienen llevando la jornada'},
        {t:'Categoría de movimiento',v:'Persigue — el precio acompaña la tendencia'}
      ],
      resultado:'Cuando estas 3 capas coinciden así, esta combinación acertó 63.9% de 180 veces este mes.'
    },
    rango:{
      title:'Rango / Satélite — evolución del acierto',
      pts:'0,48 25,50 50,44 75,46 100,38 125,40 150,30 175,34 200,26 225,30 250,20 275,24 300,18',
      w:50,l:30,n:80,
      capas:[
        {t:'Sesgo de fondo',v:'Sin dirección clara — oscila entre un piso y un techo'},
        {t:'Posición vs. VWAP',v:'Rebota cerca del promedio del día — equilibrio entre compradores y vendedores'},
        {t:'Categoría de movimiento',v:'Retroceso — el precio corrige buscando un extremo para rebotar'}
      ],
      resultado:'Cuando estas 3 capas coinciden así, esta combinación acertó 62.5% de 80 veces este mes.'
    }
  };
  document.querySelectorAll('.strat-row[data-s]').forEach(function(r){
    r.addEventListener('click',function(){
      var d=stratData[r.dataset.s];
      document.getElementById('strat-title').textContent=d.title;
      document.getElementById('strat-nums').innerHTML='<div><b>'+d.w+'</b>ganadas</div><div><b>'+d.l+'</b>perdidas</div><div><b>'+d.n+'</b>total (n)</div>';
      var svg=document.getElementById('svg-strat');
      svg.innerHTML='<polyline points="'+d.pts+'" fill="none" stroke="var(--gold)" stroke-width="2" class="tline"></polyline>';
      document.getElementById('strat-capas').innerHTML=d.capas.map(function(c,i){
        return '<div class="capa-row"><div class="capa-num">'+(i+1)+'</div><div><span class="capa-t">'+c.t+'</span><div class="capa-v">'+c.v+'</div></div></div>';
      }).join('');
      document.getElementById('strat-result').textContent=d.resultado;
      document.getElementById('d-strat').classList.add('on');
      drawLine(svg.querySelector('.tline'));
    });
  });

  document.querySelectorAll('.detail.on .tline').forEach(drawLine);

  function jitterPoints(pts){
    return pts.split(' ').map(function(pair){
      var xy=pair.split(',');
      var y=parseFloat(xy[1])+(Math.random()*6-3);
      y=Math.max(4,Math.min(60,y));
      return xy[0]+','+y.toFixed(1);
    }).join(' ');
  }
  setInterval(function(){
    var poly=document.querySelector('.detail.on .tline');
    if(!poly) return;
    var pts=jitterPoints(poly.getAttribute('points'));
    poly.classList.add('fading');
    setTimeout(function(){
      poly.setAttribute('points',pts);
      poly.classList.remove('fading');
      poly.classList.remove('drawn');
      void poly.getBoundingClientRect();
      requestAnimationFrame(function(){poly.classList.add('drawn');});
    },260);
  },5000);

  (function(){
    var TICKS_PER_TRADE=10;
    var CLOSE_PAUSE_MS=15000;
    var candlesEl=document.getElementById('tlive-candles');
    var statusEl=document.getElementById('tlive-status');
    var pnlEl=document.getElementById('tlive-pnl');
    var capasEl=document.getElementById('tlive-capas');
    var resultEl=document.getElementById('tlive-result');
    if(!candlesEl||!statusEl||!pnlEl) return;

    var candles=[];
    var tick=0;
    var open=true;
    var current=null;

    var cargaOpciones=[
      {dir:'compra',entry:2048.30,capas:[
        {t:'Sesgo de fondo',v:'Confirmado en nuestras temporalidades de análisis — misma dirección en el corto y el largo plazo'},
        {t:'Posición vs. VWAP',v:'58% del tiempo por encima del promedio del día al momento de cargar'},
        {t:'Categoría de movimiento',v:'Persigue — el precio acompaña la tendencia'}
      ],resultado:'Trade cargado: compra Oro a 2,048.30 · SL 2,041.00 · TP 2,063.00 · lote 0.10 (ejemplo)'},
      {dir:'venta',entry:2051.80,capas:[
        {t:'Sesgo de fondo',v:'Sin dirección clara — rebota entre un piso y un techo'},
        {t:'Posición vs. VWAP',v:'Cerca del promedio del día al momento de cargar'},
        {t:'Categoría de movimiento',v:'Retroceso — el precio corrige buscando un extremo'}
      ],resultado:'Trade cargado: venta Oro a 2,051.80 · SL 2,058.00 · TP 2,040.00 · lote 0.10 (ejemplo)'}
    ];

    var auditRowsEl=document.getElementById('tlive-audit-rows');
    if(auditRowsEl){
      var AUDIT_HOY=[
        {hora:'09:14',tipo:'Análisis',detalle:'Oro — señal Tendencia detectada',estado:'revisado',cls:''},
        {hora:'09:16',tipo:'Carga',detalle:'Compra 2,048.30 · lote 0.10',estado:'confirmado',cls:'win'},
        {hora:'09:16',tipo:'Monitoreo',detalle:'Piso escalonado activo',estado:'vigilando',cls:''},
        {hora:'11:42',tipo:'Cierre',detalle:'Piso de ganancia alcanzado',estado:'+$18.40',cls:'win'},
        {hora:'13:05',tipo:'Análisis',detalle:'Oro — sin señal clara',estado:'descartado',cls:''},
        {hora:'15:20',tipo:'Carga',detalle:'Venta 2,051.80 · lote 0.10',estado:'confirmado',cls:'win'},
        {hora:'16:48',tipo:'Cierre',detalle:'Límite de pérdida alcanzado',estado:'-$6.10',cls:'loss'}
      ];
      auditRowsEl.innerHTML=AUDIT_HOY.map(function(r){
        return '<div class="tl-row"><span>'+r.hora+'</span><span>'+r.tipo+'</span><span>'+r.detalle+'</span><span class="tl-res '+r.cls+'">'+r.estado+'</span></div>';
      }).join('');
    }

    function pintarCarga(){
      current=cargaOpciones[Math.floor(Math.random()*cargaOpciones.length)];
      statusEl.textContent='Trade activo · Oro, '+current.dir+' desde '+current.entry.toFixed(2)+' (ejemplo simulado)';
      if(!capasEl) return;
      capasEl.innerHTML=current.capas.map(function(x,i){
        return '<div class="capa-row"><div class="capa-num">'+(i+1)+'</div><div><span class="capa-t">'+x.t+'</span><div class="capa-v">'+x.v+'</div></div></div>';
      }).join('');
      if(resultEl) resultEl.textContent=current.resultado;
    }

    function renderCandles(){
      if(candles.length<1){candlesEl.innerHTML='';return;}
      var w=300,h=100,topPad=18,slot=w/TICKS_PER_TRADE,bw=Math.min(13,slot*0.5);
      var highs=candles.map(function(c){return c.h;});
      var lows=candles.map(function(c){return c.l;});
      var maxP=Math.max.apply(null,highs);
      var minP=Math.min.apply(null,lows);
      var range=Math.max(0.5,maxP-minP);
      function y(p){return (h-6)-((p-minP)/range)*(h-topPad-10);}
      var entryY=y(current.entry);
      var entryLine='<line x1="0" y1="'+entryY+'" x2="'+w+'" y2="'+entryY+'" stroke="var(--silver)" stroke-width="1" stroke-dasharray="3,3"/>'+
        '<text x="2" y="'+(entryY-3)+'" font-size="7.5" fill="var(--silver-text)">'+current.entry.toFixed(2)+'</text>';
      candlesEl.innerHTML=entryLine+candles.map(function(c,i){
        var cx=i*slot+slot/2;
        var up=c.c>=c.o;
        var color=up?'var(--candle-up)':'var(--candle-down)';
        var openY=y(c.o),closeY=y(c.c),highY=y(c.h),lowY=y(c.l);
        var top=Math.min(openY,closeY),bodyH=Math.max(1.2,Math.abs(closeY-openY));
        var isLast=i===candles.length-1;
        var label=isLast?('<text x="'+cx+'" y="'+(highY-5)+'" text-anchor="middle" font-size="8" fill="var(--ink-muted)">'+c.c.toFixed(2)+'</text>'):'';
        return label+
               '<line x1="'+cx+'" y1="'+highY+'" x2="'+cx+'" y2="'+lowY+'" stroke="'+color+'" stroke-width="1.2"/>'+
               '<rect x="'+(cx-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+bodyH+'" fill="'+color+'"/>';
      }).join('');
    }

    function step(){
      if(!open) return;
      var bias=current.dir==='compra'?0.25:-0.25;
      var prevClose=candles.length?candles[candles.length-1].c:current.entry;
      var o=prevClose;
      var c=o+(Math.random()*2-1)+bias;
      var h=Math.max(o,c)+Math.random()*0.6;
      var l=Math.min(o,c)-Math.random()*0.6;
      candles.push({o:o,c:c,h:h,l:l});
      tick++;
      renderCandles();
      var priceMove=current.dir==='compra'?(c-current.entry):(current.entry-c);
      var pnl=priceMove*10;
      pnlEl.textContent=(pnl>=0?'+':'-')+'$'+Math.abs(pnl).toFixed(2);
      if(tick>=TICKS_PER_TRADE){
        open=false;
        statusEl.textContent='Operación cerrada · resultado '+(pnl>=0?'+':'-')+'$'+Math.abs(pnl).toFixed(2)+' (ejemplo simulado)';
        setTimeout(function(){
          candles=[];
          tick=0;
          open=true;
          pnlEl.textContent='+$0.00';
          pintarCarga();
          renderCandles();
        },CLOSE_PAUSE_MS);
      }
    }
    pintarCarga();
    step();
    setInterval(step,5000);
  })();

  document.querySelectorAll('.plan-btn[data-plan]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var sel=document.getElementById('tr-plan');
      if(sel) sel.value=a.dataset.plan;
      document.getElementById('reg-anchor').scrollIntoView({behavior:'smooth'});
    });
  });

  var _submitLog=[];
  function _canSubmit(){
    var now=Date.now();
    _submitLog=_submitLog.filter(function(t){return now-t<60000;});
    if(_submitLog.length>=3) return false;
    _submitLog.push(now);
    return true;
  }
  function validateEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
  function validatePhone(v){return /^\+?[\d\s\-()]{7,20}$/.test(v);}

  var submitBtn=document.getElementById('reg-submit');
  if(submitBtn) submitBtn.addEventListener('click',function(){
    var errEl=document.getElementById('reg-error');
    if(!_canSubmit()){
      errEl.textContent='Demasiados intentos. Esperá un momento.';
      errEl.classList.add('on');
      return;
    }
    var hp=document.querySelector('input[name="website5"]');
    if(hp&&hp.value){return;}
    var name=document.getElementById('tr-name').value.trim();
    var email=document.getElementById('tr-email').value.trim();
    var phone=document.getElementById('tr-phone').value.trim();
    if(!name||!validateEmail(email)||!validatePhone(phone)){
      errEl.textContent='Completá nombre, correo y WhatsApp correctamente.';
      errEl.classList.add('on');
      return;
    }
    errEl.classList.remove('on');
    var plan='Plan: '+document.getElementById('tr-plan').value;
    var msg='Hola APA Core!\n\nMódulo: Apa Trading\nNombre: '+name+'\nCorreo: '+email+'\nWhatsApp: '+phone+'\n'+plan+'\n\nQuiero unirme a la lista de espera.';
    var waUrl=window._WA+'?text='+encodeURIComponent(msg);
    document.getElementById('reg-wa-link').href=waUrl;
    document.getElementById('reg-form').style.display='none';
    document.getElementById('reg-success').classList.add('on');
    window.open(waUrl,'_blank','noopener,noreferrer');
  });

  var mob=document.getElementById('stickyMob');
  window.addEventListener('scroll',function(){
    if(window.innerWidth>700){mob.style.display='';return;}
    mob.style.display=window.scrollY<200?'none':'flex';
  },{passive:true});
  var stickyCta=document.getElementById('sticky-cta');
  if(stickyCta) stickyCta.addEventListener('click',function(){
    document.getElementById('reg-anchor').scrollIntoView({behavior:'smooth'});
  });

  document.querySelectorAll('.plan-how-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var target=document.getElementById(btn.getAttribute('data-how'));
      if(!target) return;
      var open=!target.classList.contains('on');
      target.classList.toggle('on',open);
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
  });

  var aiOpen=false;
  var aiFab=document.getElementById('aiFab');
  if(aiFab) aiFab.addEventListener('click',function(){
    aiOpen=!aiOpen;
    document.getElementById('aiPopup').classList.toggle('open',aiOpen);
    aiFab.textContent=aiOpen?'✕':'💬';
  });
})();
