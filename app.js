const $=id=>document.getElementById(id);const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)};
$('text').addEventListener('input',()=>{$('count').textContent=`${$('text').value.length} / 1200`});
function say(text){if(!text.trim()){toast('اكتب نصاً أولاً.');return}if(!('speechSynthesis'in window)){toast('المتصفح لا يدعم المعاينة الصوتية.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=$('country').value;u.rate=1;const voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('ar'));if(voices.length){const g=$('gender').value;u.voice=voices.find(v=>g==='female'?/female|woman|zira|laila|salma/i.test(v.name):/male|man|hamza|tarik/i.test(v.name))||voices[0]}u.onstart=()=>{$('player').hidden=false;toast('بدأ تشغيل المعاينة الصوتية')};u.onerror=()=>toast('تعذر تشغيل الصوت على هذا الجهاز');speechSynthesis.speak(u)}
$('convert').addEventListener('click',()=>say($('text').value));$('stop').addEventListener('click',()=>{speechSynthesis.cancel();toast('تم إيقاف الصوت')});
document.querySelectorAll('.play-sample').forEach(b=>b.addEventListener('click',()=>say(b.dataset.sample)));
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.tab==='celebs')$('voices').scrollIntoView({behavior:'smooth'});else $('text').focus()}));
$('adminBtn').addEventListener('click',()=>{$('adminPanel').hidden=!$('adminPanel').hidden});
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>toast(`اخترت الخطة ${b.dataset.plan} — ربط الدفع مطلوب لتفعيلها.`)));
$('langBtn').addEventListener('click',()=>toast('سيتم إضافة الواجهة الإنجليزية في مرحلة الترجمة.'));
$('menuBtn').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
if('speechSynthesis'in window)speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();
// Country cards select the matching country in the voice form.
document.querySelectorAll(".country-card").forEach(card=>{
 card.addEventListener("click",()=>{
  const country=document.getElementById("country");
  if(country){country.value=card.dataset.country;country.dispatchEvent(new Event("change",{bubbles:true}));}
  document.getElementById("text")?.scrollIntoView({behavior:"smooth",block:"center"});
 });
});
