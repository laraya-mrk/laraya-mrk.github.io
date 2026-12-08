(function(){
var io='IntersectionObserver' in window?new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('tampak');io.unobserve(x.target);}});},{threshold:.12}):null;
document.querySelectorAll('.muncul').forEach(function(el){io?io.observe(el):el.classList.add('tampak');});
document.querySelectorAll('[data-salin]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.salin).innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Tersalin';},function(){b.textContent='Salin manual';});});});
var k=document.getElementById('data-kutipan');if(k){try{var a=JSON.parse(k.textContent);if(a.length){var x=a[Math.floor(Math.random()*a.length)];document.getElementById('kutipan-teks').textContent=x.t;var c=document.getElementById('kutipan-sumber');c.textContent=x.s;c.parentNode.href=x.u;}}catch(e){}}
var g=document.getElementById('katalog');if(g){var f='semua',q='',btn=document.querySelectorAll('.filter button'),inp=document.getElementById('cari');
var p=new URLSearchParams(location.search).get('lini');if(p){f=p;}
function jalan(){var n=0;g.querySelectorAll('.kartu-buku').forEach(function(el){var ok=(f==='semua'||el.dataset.lini===f||(f==='segera'&&el.dataset.status==='segera'))&&(!q||el.dataset.cari.indexOf(q)>-1);el.style.display=ok?'':'none';if(ok)n++;});btn.forEach(function(b){b.classList.toggle('aktif',b.dataset.f===f);});document.getElementById('kosong').style.display=n?'none':'';}
btn.forEach(function(b){b.addEventListener('click',function(){f=b.dataset.f;jalan();});});if(inp)inp.addEventListener('input',function(){q=inp.value.toLowerCase().trim();jalan();});jalan();}
})();