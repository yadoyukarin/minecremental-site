// いまのページのリンクに印をつける・サーバーの住所をコピーする
(function(){
  var here=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('nav a').forEach(function(a){ if(a.getAttribute('href')===here) a.classList.add('on'); });
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-copy');
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){
        var o=b.textContent; b.textContent='コピーしました'; b.classList.add('done');
        setTimeout(function(){ b.textContent=o; b.classList.remove('done'); },1600);
      }).catch(function(){});
    });
  });
})();
