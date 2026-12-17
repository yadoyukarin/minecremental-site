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

  // ゲームの画像を押すと、ページの上に大きく出す（Esc・背景・×で閉じる。左右キーで前後の画像）
  var links=[].slice.call(document.querySelectorAll('.shot[href], .shot a[href]'));
  if(!links.length) return;
  var box=document.createElement('div'); box.className='lb'; box.hidden=true;
  box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','画像を大きく表示');
  box.innerHTML='<button type="button" class="lb-x" aria-label="閉じる">×</button><button type="button" class="lb-prev" aria-label="前の画像">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-next" aria-label="次の画像">›</button>';
  document.body.appendChild(box);
  var img=box.querySelector('img'), cap=box.querySelector('figcaption'), cur=0, back=null;
  function show(i){
    cur=(i+links.length)%links.length;
    var a=links[cur], t=a.querySelector('img');
    img.src=a.getAttribute('href'); img.alt=t?t.alt:''; cap.textContent=t?t.alt:'';
  }
  function open(i){ back=document.activeElement; show(i); box.hidden=false; document.body.classList.add('lb-on'); box.querySelector('.lb-x').focus(); }
  function close(){ box.hidden=true; document.body.classList.remove('lb-on'); img.removeAttribute('src'); if(back) back.focus(); }
  links.forEach(function(a,i){ a.removeAttribute('target'); a.addEventListener('click',function(e){ e.preventDefault(); open(i); }); });
  box.addEventListener('click',function(e){ if(e.target===box||e.target.tagName==='FIGURE') close(); });
  box.querySelector('.lb-x').addEventListener('click',close);
  box.querySelector('.lb-prev').addEventListener('click',function(){ show(cur-1); });
  box.querySelector('.lb-next').addEventListener('click',function(){ show(cur+1); });
  document.addEventListener('keydown',function(e){
    if(box.hidden) return;
    if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') show(cur-1); else if(e.key==='ArrowRight') show(cur+1);
  });
})();
