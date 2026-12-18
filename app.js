(() => {
  const cfg = window.SYDNEY_CONFIG;
  const $ = id => document.getElementById(id);
  const monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const weather = {
    rain:{label:'Chuva leve',icon:'☔'}, snow:{label:'Neve',icon:'❄️'}, heat:{label:'Calor',icon:'☀️'}, storm:{label:'Tempestade',icon:'⛈️'}
  };
  if (cfg.logoImage) { const logo = document.createElement('img'); logo.src = cfg.logoImage; logo.alt = 'SWYD Sydney'; logo.className = 'custom-logo'; $('brandMark').replaceChildren(logo); }
  let selectedWeather = cfg.weather.condition in weather ? cfg.weather.condition : 'rain';
  function setWeather(){ $('weatherIcon').textContent=weather[selectedWeather].icon; $('weatherLabel').textContent=weather[selectedWeather].label; $('temperature').textContent=cfg.weather.temperature; $('tempInput').value=cfg.weather.temperature; document.querySelectorAll('.weather-option').forEach(b=>b.classList.toggle('active',b.dataset.condition===selectedWeather)); }
  $('weatherButton').addEventListener('click',()=>{$('weatherMenu').hidden=!$('weatherMenu').hidden;});
  $('weatherOptions').innerHTML=Object.entries(weather).map(([key,v])=>`<button type="button" class="weather-option" data-condition="${key}">${v.icon} ${v.label}</button>`).join('');
  $('weatherOptions').addEventListener('click',e=>{const b=e.target.closest('[data-condition]');if(!b)return;selectedWeather=b.dataset.condition;setWeather();});
  $('saveWeather').addEventListener('click',()=>{const n=Number($('tempInput').value);if(Number.isFinite(n)&&n>=-30&&n<=60){cfg.weather.temperature=n;setWeather();$('weatherMenu').hidden=true;toast('Clima atualizado!');}});setWeather();

  // Brasília is fixed to America/Sao_Paulo, independent of the visitor's device timezone.
  function updateClock(){ $('clock').textContent=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date()); }
  updateClock();setInterval(updateClock,1000);

  let newsIndex=0;
  $('newsTrack').innerHTML=cfg.news.map((n,i)=>`<a class="news-card" href="${safe(n.link)}"><img src="${safe(n.image)}" alt="${safe(n.title)}"><span class="news-copy"><strong>${safe(n.title)}</strong><span>${safe(n.description)}</span></span><span class="news-arrow">›</span></a>`).join('');
  $('newsDots').innerHTML=cfg.news.map((_,i)=>`<button type="button" aria-label="Novidade ${i+1}" data-index="${i}" class="${i===0?'active':''}"></button>`).join('');
  function moveNews(i){newsIndex=(i+cfg.news.length)%cfg.news.length;const cards=[...$('newsTrack').children];if(matchMedia('(max-width:760px)').matches&&cards[newsIndex])cards[newsIndex].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});$('newsDots').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active',j===newsIndex));}
  $('newsPrev').onclick=()=>moveNews(newsIndex-1);$('newsNext').onclick=()=>moveNews(newsIndex+1);$('newsDots').onclick=e=>{const b=e.target.closest('[data-index]');if(b)moveNews(Number(b.dataset.index));};

  $('platformTrack').innerHTML=cfg.platforms.map(p=>`<a class="platform-card" href="${safe(p.link)}"><span class="platform-icon">${safe(p.icon)}</span><strong>${safe(p.name)}</strong><small>${safe(p.description)}</small></a>`).join('');
  let platformOffset=0;
  function platformVisible(){return matchMedia('(max-width:760px)').matches?2:4;}
  function movePlatforms(dir){const max=Math.max(0,cfg.platforms.length-platformVisible());platformOffset=Math.max(0,Math.min(max,platformOffset+dir));const card=$('platformTrack').querySelector('.platform-card');if(!card)return;const gap=15;const step=card.getBoundingClientRect().width+gap;$('platformTrack').style.transform=`translateX(${-platformOffset*step}px)`;$('platformProgress').style.width=`${Math.min(100,platformVisible()/cfg.platforms.length*100)}%`;}
  $('platformPrev').onclick=()=>movePlatforms(-1);$('platformNext').onclick=()=>movePlatforms(1);
  // Arraste horizontal no carrossel de plataformas (útil em webviews móveis).
  let platformTouchStart=null;
  $('platformTrack').addEventListener('touchstart',e=>{platformTouchStart=e.touches[0].clientX;},{passive:true});
  $('platformTrack').addEventListener('touchend',e=>{if(platformTouchStart===null)return;const delta=e.changedTouches[0].clientX-platformTouchStart;if(Math.abs(delta)>35)movePlatforms(delta<0?1:-1);platformTouchStart=null;},{passive:true});
  window.addEventListener('resize',()=>{platformOffset=0;movePlatforms(0)});movePlatforms(0);

  let events=[];try{const saved=JSON.parse(localStorage.getItem('sydney-events')||'null');events=Array.isArray(saved)?saved:cfg.events.map(e=>({...e}));}catch{events=cfg.events.map(e=>({...e}));}
  let visibleMonth=new Date(2026,11,1),editingId=null;
  const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  function persist(){localStorage.setItem('sydney-events',JSON.stringify(events));}
  function renderCalendar(){const y=visibleMonth.getFullYear(),m=visibleMonth.getMonth();$('monthLabel').textContent=`${monthNames[m]} ${y}`;const first=new Date(y,m,1),offset=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate();let html=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(d=>`<div class="weekday">${d}</div>`).join('');for(let i=0;i<offset;i++)html+='<div class="day-cell empty"></div>';for(let d=1;d<=days;d++){const key=dateKey(new Date(y,m,d));const todays=events.filter(e=>e.date===key);const today=key===dateKey(new Date());html+=`<div class="day-cell ${today?'today':''}"><span class="day-number">${d}</span>${todays.map(e=>`<button class="event-chip ${safe(e.type)}" type="button" data-event="${safe(e.id)}" title="Editar ${safe(e.title)}">${safe(e.title)}</button>`).join('')}</div>`;}const remainder=(7-((offset+days)%7))%7;for(let i=0;i<remainder;i++)html+='<div class="day-cell empty"></div>'; $('calendarGrid').innerHTML=html;$('eventCount').textContent=`${events.length} ${events.length===1?'evento cadastrado':'eventos cadastrados'}`;}
  $('monthPrev').onclick=()=>{visibleMonth=new Date(visibleMonth.getFullYear(),visibleMonth.getMonth()-1,1);renderCalendar()};$('monthNext').onclick=()=>{visibleMonth=new Date(visibleMonth.getFullYear(),visibleMonth.getMonth()+1,1);renderCalendar()};
  function openEvent(e){editingId=e?.id||null;$('dialogTitle').textContent=e?'Editar evento':'Novo evento';$('eventId').value=e?.id||'';$('eventName').value=e?.title||'';$('eventDate').value=e?.date||dateKey(visibleMonth);$('eventType').value=e?.type||'event';$('eventLink').value=e?.link||'';$('deleteEvent').hidden=!e;$('eventDialog').showModal();}
  $('addEvent').onclick=()=>openEvent();$('calendarGrid').addEventListener('click',e=>{const b=e.target.closest('[data-event]');if(b)openEvent(events.find(ev=>ev.id===b.dataset.event));});
  $('eventForm').addEventListener('submit',e=>{e.preventDefault();const title=$('eventName').value.trim(),date=$('eventDate').value;if(!title||!date)return;const item={id:editingId||`event-${Date.now()}`,date,title,type:$('eventType').value,link:$('eventLink').value.trim()||'#'};if(editingId)events=events.map(ev=>ev.id===editingId?item:ev);else events.push(item);persist();visibleMonth=new Date(`${date}T12:00:00`);renderCalendar();$('eventDialog').close();toast(editingId?'Evento atualizado!':'Evento adicionado!');});
  $('deleteEvent').onclick=()=>{if(!editingId)return;events=events.filter(e=>e.id!==editingId);persist();renderCalendar();$('eventDialog').close();toast('Evento excluído.');};
  renderCalendar();
  function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('show'),2300);}
  function safe(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
