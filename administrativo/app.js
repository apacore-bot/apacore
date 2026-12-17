(function(){
  var cats=['ventas','compras','gastos','kardex','impuestos','otros'];
  var main=document.getElementById('admin-main');

  function showMain(){
    main.hidden=false;
    cats.forEach(function(c){document.getElementById('admin-detail-'+c).hidden=true;});
  }
  function showDetail(cat){
    main.hidden=true;
    cats.forEach(function(c){document.getElementById('admin-detail-'+c).hidden=(c!==cat);});
    var detail=document.getElementById('admin-detail-'+cat);
    var back=detail.querySelector('.back-btn');
    if(back) back.focus();
  }

  document.querySelectorAll('.item-card').forEach(function(btn){
    btn.addEventListener('click',function(){showDetail(btn.getAttribute('data-cat'));});
  });
  document.querySelectorAll('.admin-detail .back-btn').forEach(function(btn){
    btn.addEventListener('click',showMain);
  });

  document.querySelectorAll('.plan-btn[data-plan]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var sel=document.getElementById('ad-plan');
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
  function validatePhone(v){return /^@[\w\d_]{4,32}$/.test(v)||/^\+?[\d\s\-()]{7,20}$/.test(v);}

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
    var name=document.getElementById('ad-name').value.trim();
    var email=document.getElementById('ad-email').value.trim();
    var phone=document.getElementById('ad-phone').value.trim();
    if(!name||!validateEmail(email)||!validatePhone(phone)){
      errEl.textContent='Completá nombre, correo y teléfono/Telegram correctamente.';
      errEl.classList.add('on');
      return;
    }
    errEl.classList.remove('on');
    var plan='Plan: '+document.getElementById('ad-plan').value;
    var subject='Lista de espera - Gestión';
    var body='Módulo: Gestión\nNombre: '+name+'\nCorreo: '+email+'\nTeléfono/Telegram: '+phone+'\n'+plan+'\n\nQuiero unirme a la lista de espera.';
    var mailUrl='mailto:apacorecompany@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    document.getElementById('reg-form').style.display='none';
    document.getElementById('reg-success').classList.add('on');
    window.open(mailUrl,'_blank');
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
