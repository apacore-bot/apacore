(function(){
  var PASSPHRASE='apaoro-owner';

  var input=document.getElementById('gate-pass');
  var err=document.getElementById('gate-err');
  var submit=document.getElementById('gate-submit');

  function tryEnter(){
    var val=(input.value||'').trim().toLowerCase();
    if(val===PASSPHRASE){
      document.getElementById('gateWrap').style.display='none';
      document.getElementById('autoPage').classList.add('on');
      err.classList.remove('on');
    }else{
      err.classList.add('on');
    }
  }

  submit.addEventListener('click',tryEnter);
  input.addEventListener('keydown',function(e){
    if(e.key==='Enter') tryEnter();
  });
})();
