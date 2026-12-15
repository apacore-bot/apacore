(function(){
  var cats=['liquidez','endeudamiento','rentabilidad','eficiencia'];
  var main=document.getElementById('fin-main');

  function showMain(){
    main.hidden=false;
    cats.forEach(function(c){document.getElementById('fin-detail-'+c).hidden=true;});
  }
  function showDetail(cat){
    main.hidden=true;
    cats.forEach(function(c){document.getElementById('fin-detail-'+c).hidden=(c!==cat);});
    var detail=document.getElementById('fin-detail-'+cat);
    var back=detail.querySelector('.back-btn');
    if(back) back.focus();
  }

  document.querySelectorAll('.quad-card').forEach(function(btn){
    btn.addEventListener('click',function(){showDetail(btn.getAttribute('data-cat'));});
  });
  document.querySelectorAll('.fin-detail .back-btn').forEach(function(btn){
    btn.addEventListener('click',showMain);
  });
})();
