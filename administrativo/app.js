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
})();
