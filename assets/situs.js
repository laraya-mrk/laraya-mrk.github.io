(function(){
var io='IntersectionObserver' in window?new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('tampak');io.unobserve(x.target);}});},{threshold:.12}):null;
document.querySelectorAll('.muncul').forEach(function(el){io?io.observe(el):el.classList.add('tampak');});
document.querySelectorAll('[data-bagikan]').forEach(function(b){b.addEventListener('click',function(){var u=b.dataset.bagikan||location.href;var hp=/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);if(hp&&navigator.share){navigator.share({title:b.dataset.judul||document.title,url:u}).catch(function(){});return;}(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.lastChild.textContent='Tautan tersalin, tempel di Instagram';},function(){prompt('Salin tautan ini lalu tempel di Instagram:',u);});});});
document.querySelectorAll('[data-salin]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.salin).innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Tersalin';},function(){b.textContent='Salin manual';});});});
var k=document.getElementById('data-kutipan');if(k){try{var a=JSON.parse(k.textContent);if(a.length){var x=a[Math.floor(Math.random()*a.length)];document.getElementById('kutipan-teks').textContent=x.t;var c=document.getElementById('kutipan-sumber');c.textContent=x.s;c.parentNode.href=x.u;}}catch(e){}}
var g=document.getElementById('katalog');if(g){var f='semua',q='',btn=document.querySelectorAll('.filter button'),inp=document.getElementById('cari');
var p=new URLSearchParams(location.search).get('lini');if(p){f=p;}
function jalan(){var n=0;g.querySelectorAll('.kartu-buku').forEach(function(el){var ok=(f==='semua'||el.dataset.lini===f||(f==='segera'&&el.dataset.status==='segera'))&&(!q||el.dataset.cari.indexOf(q)>-1);el.style.display=ok?'':'none';if(ok)n++;});btn.forEach(function(b){b.classList.toggle('aktif',b.dataset.f===f);});document.getElementById('kosong').style.display=n?'none':'';}
btn.forEach(function(b){b.addEventListener('click',function(){f=b.dataset.f;jalan();});});if(inp)inp.addEventListener('input',function(){q=inp.value.toLowerCase().trim();jalan();});jalan();}
})();
(function(){
var ly=document.querySelector('.layanan');if(!ly)return;
var s=ly.getAttribute('data-promo-sampai');
if(s){var akhir=Date.parse(s);if(!isNaN(akhir)){var sisa=akhir-Date.now();
if(sisa<0){ly.classList.add('promo-lewat');ly.querySelectorAll('[data-wa-biasa]').forEach(function(a){a.href=a.getAttribute('data-wa-biasa');});}
else{var hr=Math.ceil(sisa/86400000);ly.querySelectorAll('[data-hitung]').forEach(function(el){el.textContent=hr<=1?'berakhir hari ini':hr+' hari lagi';});}}}
var bt=ly.querySelectorAll('[data-lini-layanan]');bt.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-lini-layanan');bt.forEach(function(x){x.classList.toggle('aktif',x===b);});ly.querySelectorAll('.lk-kartu').forEach(function(k){var l=k.getAttribute('data-lini');k.style.display=(f==='semua'||l===f||l==='umum')?'':'none';});ly.querySelectorAll('.lk-grid').forEach(function(g){var ada=[].some.call(g.querySelectorAll('.lk-kartu'),function(k){return k.style.display!=='none';});g.style.display=ada?'':'none';var kp=g.previousElementSibling;if(kp&&kp.classList.contains('lk-kelompok'))kp.style.display=ada?'':'none';});});});
})();