const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal');
const icons={
logout:'<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m5-13 5 5-5 5M8 12h12"/>',
dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
grades:'<path d="M4 20v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6zM10 20V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v15zM16 20V10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v10z"/>',
tasks:'<rect x="4" y="5" width="16" height="16" rx="2.5"/><rect x="9" y="3" width="6" height="4" rx="1" fill="white"/><path d="m8 14 2.5 2.5L16 11"/>',
schedule:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 17h1m3 0h1"/>',
date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18"/>',
attendance:'<circle cx="9" cy="7" r="4"/><path d="M2 20v-1a6 6 0 0 1 6-6h2q5 0 6 6v1M16 11l2 2 4-5"/>',
calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 6h6M9 11h.1m3 0h.1m3 0h.1M9 14.5h.1m3 0h.1m3 0v3.5M9 18h.1m3 0h.1"/>',
notes:'<path d="M14 21H6q-2 0-2-2V5q0-2 2-2h12q2 0 2 2v10zM14 21v-4q0-2 2-2h4M8 8h8M8 12h5"/>',
settings:'<path d="m10 2-.8 2.5-2 .9-2.5-.8L2 9l2 2v2l-2 2 2.7 4.4 2.5-.8 2 .9L10 22h4l.8-2.5 2-.9 2.5.8L22 15l-2-2v-2l2-2-2.7-4.4-2.5.8-2-.9L14 2z"/><circle cx="12" cy="12" r="3.5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 3 6 3 8H3c0-2 3-2 3-8Zm4 11q2 3 4 0"/>',
globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
math:'<path d="M3 6h7M6.5 2.5v7M15 6h6M4 15l5 5m0-5-5 5m11-6h6m-6 5h6"/>',
book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
science:'<path d="M8 3h8M10 3v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 14q3-1 5 0t5 0"/>',
history:'<path d="M2 9 12 3l10 6zM3 21h18M5 12v6m5-6v6m4-6v6m5-6v6"/>',
art:'<path d="M13 21a9 9 0 1 1 8-9c0 4-3 4-6 4q-3 0-1 3 1 2-1 2Z"/><circle cx="7" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="9" r="1"/>',
code:'<path d="M7 7 2 12l5 5M17 7l5 5-5 5M14 4l-4 16"/>',
cap:'<path d="M2 9 12 4l10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/>',
edit:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5"/>',
check:'<path d="m5 12 5 5 9-10"/>',time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',down:'<path d="m6 9 6 6 6-6"/>',
trend:'<path d="m2 17 7-7 4 4 8-9M14 5h7v7"/>'
};
function icon(k,s=21){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function day(delta=0){let d=new Date();d.setDate(d.getDate()+delta);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const styles={math:['#416efa','#e8efff'],book:['#9254eb','#f1e9ff'],science:['#0ca880','#dff8ef'],history:['#ed8828','#fff0de'],globe:['#ef5686','#ffe8ef'],code:['#208ec8','#e0f5ff'],art:['#d459cc','#fbe6fc']};
const names=['Algebra II','English Literature','Biology','US History','Spanish II','Computer Science'];
const rus=['Алгебра II','Литература','Биология','История США','Испанский II','Информатика'];
const examples=['Quadratic equations','Chapter 5 analysis','Cell structure lab report','The Civil War essay','Vocabulary quiz','Build a web page','Reading journal'];
const exru=['Квадратные уравнения','Анализ главы 5','Лабораторная о строении клетки','Эссе о Гражданской войне','Тест по лексике','Создать веб-страницу','Читательский дневник'];
const uid=()=>Math.random().toString(36).slice(2,12);
function demo(){
 const classes=names.map((name,i)=>({name,id:'c'+i,teacher:['Mr. Davis','Ms. Parker','Dr. Wilson','Mrs. Clark','Ms. Rivera','Mr. Chen'][i],kind:Object.keys(styles)[i],room:['204','116','302','108','215','410'][i]}));
 return {lang:'en',name:'Alex Morgan',year:10,classes,
 grades:classes.flatMap(({id:c},i)=>['Homework','Quiz','Midterm'].map((name,j)=>({id:uid(),c,name,score:[[19,28,47],[18,26,44],[20,29,48],[17,25,43],[18,27,46],[20,28,48]][i][j],max:[20,30,50][j],date:day(j*4-12)}))),
 tasks:examples.map((name,i)=>({id:uid(),name,c:classes[[0,1,2,3,4,5,1][i]].id,date:day([0,0,1,2,4,5,-2][i]),done:i===6,desc:''})),
 schedule:classes.map(({id:c},i)=>({id:uid(),c,start:['08:00','09:00','10:00','11:00','12:40','13:40'][i],end:['08:50','09:50','10:50','11:50','13:30','14:30'][i],days:[1,2,3,4,5]})),
 attendance:Array.from({length:36},(_,i)=>i+1).filter(i=>![0,6].includes(new Date(day(-i)+'T12:00').getDay())).slice(0,25).map((i,j)=>({id:uid(),date:day(-i),status:j===4?'absent':j===9?'late':'present'})),notes:[]}
}
let user=null,db={lang:navigator.language.startsWith('ru')?'ru':'en'},saving=Promise.resolve(),pendingSaves=0,saveError=null,signUp=false,busy=false;
const legacyKey='orbit.student.v1';
function legacy(){
 try{const d=JSON.parse(localStorage.getItem(legacyKey));return validBackup(d)?d:null}catch{return null}
}
function accountView(register=false,email=''){
 signUp=register;
 const title=register?tr('Create account','Регистрация'):tr('Sign in','Вход');
 const logo='<div class="brand"><img src="orbit.svg" alt="">Orbit</div>';
 document.documentElement.lang=db.lang;document.title='Orbit · '+title;
 app.innerHTML=`<div class="login-page"><section class="login-box">
 <div class="login-art">${logo}<h2>${tr('Your school journal','Твой школьный дневник')}</h2><p>${tr('Check your grades, plan your week and keep track of homework.','Следи за оценками, планируй неделю и отмечай выполненные задания.')}</p></div>
 <div class="login-main"><div class="login-top">${logo}${btn('language',icon('globe',18)+tr('Русский','English'),'link')}</div>
 <h1>${title}</h1>
 <form id="account" class="form" method="post">
 ${field('email',tr('Email','Электронная почта'),email,'email','required maxlength="254" autocomplete="username" autocapitalize="none" placeholder="name@example.com"')}
 ${field('password',tr('Password','Пароль'),'','password','required maxlength="256" autocomplete="'+(register?'new-password':'current-password')+'"'+(register?' minlength="12" placeholder="'+tr('At least 12 characters','Не менее 12 символов')+'"':''))}
 ${register?field('repeat',tr('Confirm password','Повторите пароль'),'','password','required maxlength="256" autocomplete="new-password"')+
 (legacy()?'<label class="inline"><input name="move" type="checkbox">'+tr('Move my existing journal from this browser into this account.','Перенести мой прежний дневник из этого браузера в аккаунт.')+'</label>':'')+
 '<p class="muted">'+tr('Email is your login. Save your password in a safe place. There is no password reset.','Почта служит логином. Сохраните пароль в надёжном месте. Восстановление пароля недоступно.')+'</p>':''}
 <div role="alert" class="error" id="authError"></div>
 <button class="primary" type="submit">${register?tr('Create account','Зарегистрироваться'):tr('Sign in','Войти')}</button>
 </form><div class="switch">${register?tr('Already have an account?','Уже есть аккаунт?'):tr('New to Orbit?','Нет аккаунта?')}
 ${btn('switch',register?tr('Sign in','Войти'):tr('Create account','Зарегистрироваться'),'link')}</div></div></section></div>`;
 const warning=$('#authError');
 vault.ready().then(ok=>{if(!ok)throw Error()}).catch(()=>{if(warning.isConnected&&!busy&&!warning.textContent)warning.textContent=tr('Cannot connect to the journal. Check your connection and try again.','Нет связи с журналом. Проверьте подключение и повторите попытку.')})
}
async function authenticate(form){
 if(busy||user)return;
 const data=new FormData(form),email=data.get('email').trim().toLowerCase(),pass=data.get('password'),warning=$('#authError');
 const submit=form.querySelector('button[type=submit]'),label=submit.textContent;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){warning.textContent=tr('Enter a valid email address.','Введите корректный адрес почты.');return}
 if(signUp&&(pass.trim().length<12||pass!==data.get('repeat'))){
 warning.textContent=pass.trim().length<12?tr('Use at least 12 characters.','Нужно не менее 12 символов.'):tr('Passwords do not match.','Пароли не совпадают.');return}
 busy=true;warning.textContent='';submit.disabled=true;submit.textContent=tr('Please wait…','Подождите…');
 try{
  const move=signUp&&data.has('move')?legacy():null;
  const initial=signUp?(move||{...demo(),lang:db.lang,name:tr('Student','Ученик')}):null;
  const next=await vault.enter(email,pass,initial);
  if(!validBackup(next.data))throw Error('Invalid data');
  if(move)forgetLegacy(move);
  user=next.user;db=next.data;saveError=null;go('dashboard');
  if(signUp&&!move)notify(tr('Sample entries can be cleared in Settings.','Примеры можно удалить в настройках.'));
 }catch(err){
  warning.textContent=err.status===401?tr('Incorrect email or password.','Неверная почта или пароль.'):
  err.status===409?tr('This email is already registered. Sign in instead.','Эта почта уже зарегистрирована. Войдите в аккаунт.'):
  err.status===429?tr('Too many attempts. Try again in 10 minutes.','Слишком много попыток. Попробуйте через 10 минут.'):
  err.status===413?tr('This journal exceeds the 1 MB limit.','Дневник превышает лимит в 1 МБ.'):
  tr('Unable to connect. Please try again.','Не удалось подключиться. Попробуйте ещё раз.');
 }finally{busy=false;submit.disabled=false;submit.textContent=label}
}
function forgetLegacy(data){
 try{if(JSON.stringify(legacy())===JSON.stringify(data))localStorage.removeItem(legacyKey)}catch{}
}
function showSaveError(){
 const el=$('#syncWarning');if(!el)return;
 el.innerHTML=saveError? (saveError.status===409?tr('A newer copy exists. Download your changes before signing in again.','Есть более новая версия. Скачайте свои изменения перед повторным входом.'):saveError.status===413?tr('Over 1 MB. Download a copy and reduce your journal size.','Превышен лимит 1 МБ. Скачайте копию и уменьшите дневник.'):tr('Changes have not been saved.','Изменения не сохранены.'))+
 (saveError.status===409?'':btn('retry',tr('Retry','Повторить'),'link'))+btn('download',tr('Download copy','Скачать копию'),'link'):''
}
function save(msg,moved=null){
 const snapshot=structuredClone(db),current=user;
 modal.close();render();pendingSaves++;
 saving=saving.then(async()=>{
  try{
   await vault.write(current,snapshot);saveError=null;
   if(moved)forgetLegacy(moved);
   if(pendingSaves===1&&msg)notify(msg)
  }catch(err){saveError=err}finally{pendingSaves--;showSaveError()}
 });
 return saving
}
async function logout(discard=false){
 await saving;
 if(saveError&&!discard)return confirmAction('discard',tr('Sign out and discard unsaved changes? Download a copy first to keep them.','Выйти и потерять несохранённые изменения? Чтобы сохранить их, сначала скачайте копию.'));
 if(!user)return;
 const lang=db.lang;
 user=null;db={lang};backup=null;saveError=null;
 modal.close();modal.innerHTML='';document.body.classList.remove('open');$('#toast').className='';
 page='dashboard';selected=course='';accountView();window.scrollTo(0,0)
}
window.addEventListener('beforeunload',event=>{
 if(pendingSaves||saveError){event.preventDefault();event.returnValue=true}
});
window.addEventListener('pageshow',e=>{if(e.persisted&&!pendingSaves&&!saveError)logout()});
let page='dashboard',filter='open',course='',weekday=new Date().getDay(),selected='',timer;
const tr=(a,b)=>db.lang==='ru'?b:a;
const local=v=>{let i=names.indexOf(v),j=examples.indexOf(v);return esc(tr(v,i>=0?rus[i]:j>=0?exru[j]:new Map([['Homework','Домашняя работа'],['Quiz','Тест'],['Midterm','Контрольная']]).get(v)||v))};
const lookup=id=>db.classes.find(o=>o.id===id);
const totals=c=>db.grades.filter(o=>o.c===c).reduce((a,v)=>[a[0]+v.score,a[1]+v.max],[0,0]);
function pct(c){let [s,m]=totals(c);return m?s*100/m:null}
const scale=[[93,'A',4],[90,'A−',3.7],[87,'B+',3.3],[83,'B',3],[80,'B−',2.7],[77,'C+',2.3],[73,'C',2],[70,'C−',1.7],[67,'D+',1.3],[63,'D',1],[60,'D−',.7],[0,'F',0]];
const mark=p=>p==null?['','—',null]:scale.find(a=>p>=a[0]);
const percent=p=>p==null?'—':Number((Math.floor((p+1e-10)*10)/10).toFixed(1))+'%';
const avg=arr=>arr.length?arr.reduce((s,n)=>s+n,0)/arr.length:null;
function dateStr(s,opts={month:'short',day:'numeric'}){return new Date(s+'T12:00').toLocaleDateString(tr('en-US','ru-RU'),opts)}
function notify(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').className='on';timer=setTimeout(()=>$('#toast').className='',3000)}
function go(p){page=p;selected='';course='';filter='open';if(p==='schedule')weekday=new Date().getDay();modal.close();render();window.scrollTo(0,0)}
const pages=()=>({dashboard:tr('Dashboard','Обзор'),grades:tr('Grades','Оценки'),tasks:tr('Assignments','Задания'),schedule:tr('Schedule','Расписание'),attendance:tr('Attendance','Посещаемость'),calc:tr('Grade calculator','Калькулятор'),notes:tr('Notes','Заметки'),settings:tr('Settings','Настройки')})
function btn(a,t,cl='',attrs=''){return `<button type="button" class="${cl}" data-action="${a}" ${attrs}>${t}</button>`}
const add=(a,t)=>btn('new:'+a,icon('plus',18)+t,'primary');
const pending=()=>db.tasks.filter(o=>!o.done).sort((a,b)=>a.date.localeCompare(b.date))
const due=()=>pending().filter(o=>o.date===day()).length;
const late=()=>pending().filter(o=>o.date<day()).length;
const words=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?b:c;
function render(){
 if(!user)return accountView();
 document.documentElement.lang=db.lang;document.title='Orbit · '+pages()[page];
 const nav=k=>btn('page:'+k,icon(k)+pages()[k]+(k==='tasks'&&pending().length?'<span class="count">'+pending().length+'</span>':''),'nav '+(page===k?'active':''),page===k?'aria-current="page"':'');
 app.innerHTML=`<aside><div class="brand"><img src="orbit.svg" alt="">Orbit${btn('menu',icon('close'),'mobile','aria-label="Close"')}</div>
 <nav>${['dashboard','grades','tasks','schedule','attendance'].map(nav).join('')}<div class="divider"></div><small>${tr('Tools','Инструменты')}</small>${nav('calc')}${nav('notes')}</nav>
 <div class="bottom">${btn('lang',icon('globe')+tr('Русский','English'),'nav')}${nav('settings')}${btn('logout',icon('logout')+tr('Sign out','Выйти'),'nav logout')}
 ${btn('page:settings',`<span class="avatar">${esc(db.name.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase())}</span><span class="stack"><b>${esc(db.name)}</b><span>${tr('Grade '+db.year,db.year+' класс')}</span></span>`,'profile')}</div></aside>
 <div id="veil" data-action="menu"></div><main><header>${btn('menu',icon('menu',24),'mobile','aria-label="Menu"')}<h1>${pages()[page]}</h1>
 <div class="today">${icon('date',19)}${dateStr(day(),{weekday:'short',month:'long',day:'numeric',year:'numeric'})}</div>
 ${btn('notify',icon('bell',22)+(due()+late()?'<i></i>':''),'bell','aria-label="'+tr('Notifications','Уведомления')+'"')}
 ${btn('add',icon('plus',20)+'<span>'+tr('Add new','Добавить')+'</span>','primary topadd','aria-label="'+tr('Add new','Добавить')+'"')}</header>
 <div id="syncWarning" role="alert"></div>
 ${({dashboard,grades,tasks,schedule,attendance,calc,notes,settings})[page]()}</main>`;
 showSaveError();if(page==='calc'&&db.classes.length)estimate()
}
function heading(t,action=''){return '<div class="head"><h2>'+t+'</h2>'+action+'</div>'}
function stats(){
 const ps=db.classes.map(c=>pct(c.id)).filter(p=>p!=null),g=avg(ps.map(p=>mark(p)[2])),a=avg(db.attendance.map(o=>o.status==='absent'?0:100))
 return [[g===null?'—':g.toFixed(2),tr('Current GPA','Средний GPA'),'grades','cap'],[percent(avg(ps)),tr('Average grade','Средняя оценка'),'grades','trend'],[percent(a),tr('Attendance','Посещаемость'),'attendance','attendance']].map(([n,t,p,i])=>btn('page:'+p,`<b>${n}</b><span>${t}</span>`,'stat')).join('')
}
function dashboard(){
 let n=due(),l=late(),message=n?tr(`You have <b>${n} assignment${n==1?'':'s'}</b> due today.`,`Сегодня нужно сдать <b>${n} ${words(n,'задание','задания','заданий')}</b>.`):tr('No assignments due today.','На сегодня заданий нет.');
 if(l)message+=tr(' Overdue: ',' Просрочено: ')+l+'.';
 return `<section class="hero"><h2>${tr('Welcome back','Привет')}, ${esc(db.name.split(' ')[0])}!</h2><p>${message}</p><div class="stats">${stats()}</div></section>
 <div class="cols"><section class="panel">${heading(tr('My classes','Мои предметы'),btn('page:grades',tr('View grades','Все оценки'),'link'))}${classList()}</section>
 <section class="panel">${heading(tr('Upcoming assignments','Ближайшие задания'),btn('page:tasks',tr('View all','Все'),'link'))}
 ${pending().slice(0,5).map(o=>taskRow(o,true)).join('')||empty(tr('All caught up!','Всё выполнено!'))}
 ${btn('new:tasks',icon('plus',18)+tr('Add assignment','Добавить задание'),'textadd')}</section></div>`
}
function empty(t){return '<div class="empty">'+t+'</div>'}
function colored(c){let [clr,bg]=styles[c.kind];return `style="--color:${clr};--pale:${bg}"`}
function badge(c){return `<span class="badge" ${colored(c)}>${icon(c.kind,23)}</span>`}
function label(s,t){return `<span class="stack"><b>${s}</b><span>${t}</span></span>`}
function classList(){return db.classes.map(c=>{
 let p=pct(c.id);return btn('class:'+c.id,`${badge(c)}${label(local(c.name),esc(c.teacher)||tr('Class details','О предмете'))}<span class="meter"><i style="width:${p||0}%"></i></span><strong>${percent(p)}</strong><span class="letter">${mark(p)[1]}</span>`,'classrow row',colored(c))
}).join('')||empty(tr('Add your first class to get started.','Добавьте первый предмет.'))+add('classes',tr('Add class','Добавить предмет'))}
function taskRow(o,mini=false){
 let c=lookup(o.c),t=o.date===day()?tr('Today','Сегодня'):o.date===day(1)?tr('Tomorrow','Завтра'):dateStr(o.date),v=o.date<day();
 return `<div class="row task ${o.done?'done':''}"><input type="checkbox" aria-label="${esc(o.name)}" data-task="${o.id}" ${o.done?'checked':''}>${btn('edit:tasks:'+o.id,label(local(o.name),`<i class="dot" ${colored(c)}></i>${local(c.name)}`)+`<span class="due ${o.done?'':o.date<=day()?'red':o.date===day(1)?'amber':''}">${v&&!o.done?tr('Overdue','Просрочено')+' · ':''}${mini?t:dateStr(o.date,{month:'short',day:'numeric',year:'numeric'})}</span>`,'taskbody')}</div>`
}

function tabs(list,sel,action){return '<div class="tabs">'+list.map(([k,t])=>btn(action+':'+k,t,sel==k?'chosen':'')).join('')+'</div>'}
function field(name,title,val='',type='text',extra=''){return `<label>${title}<input name="${name}" type="${type}" value="${esc(val)}" ${extra}></label>`}
function select(name,title,list,val){return `<label>${title}<select name="${name}" required>${list.map(([id,t])=>`<option value="${id}" ${val==id?'selected':''}>${t}</option>`).join('')}</select></label>`}
const choose=(v,all=false)=>select('c',all?'':tr('Class','Предмет'),[...(all?[['',tr('All classes','Все предметы')]]:[]),...db.classes.map(c=>[c.id,local(c.name)])],v);
function tasks(){
 let list=db.tasks.filter(o=>(!course||o.c===course)&&(filter==='all'||o.done===(filter==='done'))).sort((a,b)=>a.date.localeCompare(b.date))
 return `<section class="panel">${heading(tr('Assignment list','Список заданий'),add('tasks',tr('Assignment','Задание')))}<div class="controls">${tabs([['open',tr('To do','В работе')],['done',tr('Completed','Готово')],['all',tr('All','Все')]],filter,'filter')}${choose(course,true)}</div>${list.map(o=>taskRow(o)).join('')||empty(tr('No assignments here.','Здесь нет заданий.'))}</section>`
}
function grades(){
 let c=lookup(selected);
 if(!c)return `<section class="panel">${heading(tr('My classes','Мои предметы'),db.classes.length?add('classes',tr('Class','Предмет')):'')}${classList()}</section><section class="panel">${heading(tr('Recent grades','Последние оценки'),add('grades',tr('Grade','Оценка')))}${gradeList()}</section>`;
 let [s,m]=totals(c.id);
 return `<div class="controls">${btn('page:grades',tr('All classes','Все предметы'),'link')}${btn('edit:classes:'+selected,icon('edit',17)+tr('Edit class','Изменить предмет'),'secondary')}</div>
 <section class="panel"><div class="head">${badge(c)}${label(local(c.name),[esc(c.teacher),esc(c.room)].filter(Boolean).join(' · '))}<h2>${mark(pct(c.id))[1]} · ${percent(pct(c.id))}</h2></div>
 <div class="controls"><span>${s} / ${m} ${tr('points','баллов')}</span>${btn('forecast:'+selected,icon('calc',17)+tr('Grade calculator','Калькулятор'),'link')}</div></section>
 <section class="panel">${heading(tr('Grades','Оценки'),add('grades',tr('Grade','Оценка')))}${gradeList(c.id)}</section><section class="panel">${heading(tr('To do','В работе'),add('tasks',tr('Assignment','Задание')))}${pending().filter(o=>o.c===selected).map(o=>taskRow(o)).join('')||empty(tr('No assignments due.','Нет заданий.'))}</section>`
}
function gradeList(id){return db.grades.filter(o=>!id||o.c===id).sort((a,b)=>b.date.localeCompare(a.date)).map(o=>{
 const c=lookup(o.c);return btn('edit:grades:'+o.id,badge(c)+label(local(o.name),local(c.name)+' · '+dateStr(o.date,{month:'short',day:'numeric',year:'numeric'}))+'<b>'+o.score+' / '+o.max+'</b><span class="letter">'+mark(o.score*100/o.max)[1]+'</span>','row',colored(c))
}).join('')||empty(tr('No grades yet.','Пока нет оценок.'))}
const days=()=>tr(['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],['Вс','Пн','Вт','Ср','Чт','Пт','Сб']);
function time(t){let [h,m]=t.split(':');return tr((h%12||12)+':'+m+(h>=12?' PM':' AM'),t)}
function schedule(){
 let entries=db.schedule.filter(o=>o.days.includes(weekday)).sort((a,b)=>a.start.localeCompare(b.start))
 return `<section class="panel">${heading(tr('Weekly schedule','Расписание на неделю'),add('schedule',tr('Lesson','Урок')))}<div class="controls">${tabs([1,2,3,4,5,6,0].map(i=>[i,days()[i]]),weekday,'weekday')}</div>${entries.map(o=>{
 let c=lookup(o.c);
 return btn('edit:schedule:'+o.id,badge(c)+label(local(c.name),[esc(c.teacher),c.room?tr('Room ','Каб. ')+esc(c.room):''].filter(Boolean).join(' · '))+'<b class="time">'+time(o.start)+' – '+time(o.end)+'</b>','row')
 }).join('')||empty(tr('No lessons scheduled.','На этот день уроков нет.'))}</section>`
}
const statuses=()=>[['present',tr('Present','Был на уроках')],['late',tr('Late','Опоздал')],['absent',tr('Absent','Отсутствовал')]];
function attendance(){
 return `<section class="panel">${heading(tr('School days','Учебные дни'),add('attendance',tr('Record','Запись')))}<div class="controls">${statuses().map(([s,t])=>t+' · '+db.attendance.filter(o=>o.status===s).length).join(' &nbsp; ')}</div>${[...db.attendance].sort((a,b)=>b.date.localeCompare(a.date)).map(o=>btn('edit:attendance:'+o.id,icon('date')+label(dateStr(o.date,{weekday:'long',month:'long',day:'numeric',year:'numeric'}),'')+'<span class="due '+(o.status==='absent'?'red':o.status==='late'?'amber':'green')+'">'+statuses().find(a=>a[0]===o.status)[1]+'</span>','row')).join('')||empty(tr('No attendance records yet.','Пока нет записей.'))}</section>`
}
const num='required min="1" max="1000000" step="1"';
function calc(){return `<section class="panel">${heading(tr('What score do I need?','Сколько баллов нужно?'))}
 ${!db.classes.length?add('classes',tr('Add class','Добавить предмет')):`<div class="form" id="estimate">${choose(course)}<div class="pair">${field('target',tr('Target grade (%)','Цель (%)'),90,'number','min="0" max="100" step="0.1" required')}${field('max',tr('Next assignment points','Максимум за работу'),100,'number',num)}</div><output></output></div>`}</section>
 <section class="panel">${heading(tr('Grading scale','Шкала оценок'))}<p class="muted">${tr('Each class grade is total points earned divided by total possible points. GPA is the unweighted average of grade points across graded classes. Percentages are rounded down to one decimal place.','Оценка по предмету равна сумме набранных баллов, делённой на сумму максимальных. GPA — среднее баллов по предметам с оценками без весовых коэффициентов. Проценты округляются вниз до десятых.')}</p>
 <div class="scale">${scale.map(([p,l,g])=>'<span><b>'+l+'</b> ≥ '+p+'% · '+g.toFixed(1)+'</span>').join('')}</div></section>`}
function estimate(){
 const el=$('#estimate'),out=el.querySelector('output'),[s,m]=totals(el.querySelector('select').value),x=Number($('[name=max]').value),target=Number($('[name=target]').value);
 if(el.querySelector(':invalid')){out.textContent=tr('Check your target and point values.','Проверьте цель и баллы.');return}
 let need=Math.max(0,Math.ceil(target*(m+x)/100-s-1e-8)),best=percent((s+x)*100/(m+x));
 out.innerHTML=tr('Current points','Текущие баллы')+': '+s+' / '+m+'<h2>'+(need>x?tr('Best possible grade: ','Лучшая возможная оценка: ')+best:tr('You need ','Нужно набрать ')+need+' / '+x)+'</h2>'+(need>x?tr('You would need '+need+' points. This assignment alone is not enough.','Нужно '+need+' баллов. Одной работы недостаточно.'):tr('That gives you ','Итоговая оценка: ')+percent((s+need)*100/(m+x)))
}
function notes(){return `<section class="panel">${heading(tr('My notes','Мои заметки'),add('notes',tr('Note','Заметка')))}${db.notes.map(o=>btn('edit:notes:'+o.id,label(esc(o.name),esc(o.desc)),'note row')).join('')||empty(tr('Save study ideas and reminders here.','Сохраняйте здесь идеи и напоминания.'))}</section>`}
function settings(){
 return `<section class="panel">${heading(tr('Account','Аккаунт'),btn('logout',tr('Sign out','Выйти'),'secondary'))}<p class="muted" style="overflow-wrap:anywhere">${esc(user.email)}</p>
 ${legacy()?btn('move',tr('Move previous browser journal here','Перенести прежний дневник из браузера'),'secondary'):''}</section><section class="panel">${heading(tr('Student profile','Профиль ученика'))}<form class="form" id="profile">${field('name',tr('Name','Имя'),db.name,'text','required maxlength="45"')}${select('year',tr('Grade level','Класс'),Array.from({length:12},(_,i)=>[i+1,i+1]),db.year)}${select('lang',tr('Language','Язык'),[['en','English'],['ru','Русский']],db.lang)}<button class="primary">${tr('Save changes','Сохранить')}</button></form></section>
 <section class="panel">${heading(tr('Journal data','Данные журнала'))}<p class="muted">${tr('This journal starts with sample entries. Records are encrypted in your browser and saved to your account. Downloaded backups are not encrypted. Clearing the journal removes all classes, grades, assignments, lessons, attendance and notes. Your profile stays.','В начале журнал заполнен примерами. Записи шифруются в браузере и сохраняются в аккаунте. Скачанные резервные копии не зашифрованы. Очистка удалит все предметы, оценки, задания, уроки, посещаемость и заметки. Профиль сохранится.')}</p><div class="controls">${btn('download',tr('Download backup','Скачать копию'),'secondary')}${btn('upload',tr('Restore backup','Загрузить копию'),'secondary')}<input type="file" id="backup" accept="application/json,.json" hidden></div><div class="controls">${btn('clear',tr('Clear journal','Очистить журнал'),'danger')}${btn('demo',tr('Restore sample data','Загрузить примеры'),'secondary')}</div></section>`
}

function popup(title,body){
 modal.innerHTML='<div class="head"><h2 id="modalTitle">'+title+'</h2>'+btn('close',icon('close'),'round','aria-label="'+tr('Close','Закрыть')+'"')+'</div>'+body;
 modal.setAttribute('aria-labelledby','modalTitle');if(!modal.open)modal.showModal()
}
function download(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='Orbit-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
let backup;
function validBackup(d){
 const txt=(v,n=90)=>typeof v==='string'&&v.length<=n, name=v=>txt(v)&&!!v.trim(),ident=v=>txt(v)&&/^[a-z0-9]{1,30}$/.test(v);
 const date=v=>txt(v)&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&new Date(v+'T00:00Z').toISOString().slice(0,10)===v;
 const clock=v=>txt(v)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
 if(!d||!name(d.name)||!['en','ru'].includes(d.lang)||!Number.isInteger(+d.year)||+d.year<1||+d.year>12||!/^\d{1,2}$/.test(String(d.year)))return false;
 for(let k of Object.keys(types())){
 if(!Array.isArray(d[k])||d[k].some(o=>!o||!ident(o.id))||new Set(d[k].map(o=>o.id)).size!==d[k].length)return false
 }
 const ids=new Set(d.classes.map(c=>c.id));
 return d.classes.every(c=>name(c.name)&&txt(c.teacher)&&txt(c.room)&&txt(c.kind)&&Object.hasOwn(styles,c.kind))&&
 d.tasks.every(t=>ids.has(t.c)&&name(t.name)&&date(t.date)&&typeof t.done==='boolean'&&txt(t.desc,8000))&&
 d.grades.every(g=>ids.has(g.c)&&name(g.name)&&date(g.date)&&Number.isInteger(g.max)&&Number.isInteger(g.score)&&g.max>0&&g.max<=1000000&&g.score>=0&&g.score<=g.max)&&
 d.schedule.every(s=>ids.has(s.c)&&clock(s.start)&&clock(s.end)&&s.start<s.end&&Array.isArray(s.days)&&s.days.length>0&&s.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6))&&
 d.attendance.every(a=>date(a.date)&&['present','absent','late'].includes(a.status))&&
 d.notes.every(n=>name(n.name)&&txt(n.desc,8000))
}
async function loadBackup(file){
 const owner=user;
 if(!file)return;
 try{
 if(file.size>5000000)throw Error();
 const d=JSON.parse(await file.text());
 if(!validBackup(d))throw Error();
 if(owner!==user)return;backup=d;confirmAction('restore',tr('Replace your profile and all current records with this backup?','Заменить профиль и все текущие записи данными из этой копии?'))
 }catch{notify(tr('Choose a valid Orbit backup (up to 5 MB).','Выберите резервную копию Orbit размером до 5 МБ.'))}
}
const types=()=>({tasks:tr('Assignment','Задание'),grades:tr('Grade','Оценка'),classes:tr('Class','Предмет'),schedule:tr('Lesson','Урок'),attendance:tr('Attendance','Посещаемость'),notes:tr('Note','Заметка')});
function editor(k,id='',next=''){
 let o=db[k].find(i=>i.id===id)||{},prep=['tasks','schedule','grades'].includes(k);
 if(prep&&!db.classes.length)return editor('classes','',''+k);
 let f=prep?choose(o.c||selected||course):'';
 if(['tasks','grades','classes','notes'].includes(k))f+=field('name',tr('Title','Название'),o.name,'text','required maxlength="90"');
 if(k==='classes')f+=field('teacher',tr('Teacher','Преподаватель'),o.teacher,'text','maxlength="60"')+field('room',tr('Room','Кабинет'),o.room,'text','maxlength="35"')+'<div>'+tr('Class icon','Значок')+'</div><div class="choices">'+Object.keys(styles).map(kind=>`<label><input type="radio" name="kind" value="${kind}" ${(o.kind||'math')===kind?'checked':''} aria-label="${kind}">${badge({kind})}</label>`).join('')+'</div>';
 if(k==='grades')f+='<div class="pair">'+field('score',tr('Points earned','Набрано баллов'),o.score,'number','min="0" max="1000000" required')+field('max',tr('Points possible','Всего баллов'),o.max??100,'number',num)+'</div>';
 if(k==='attendance')f+=select('status',tr('Status','Статус'),statuses(),o.status);
 if(['tasks','grades','attendance'].includes(k))f+=field('date',k==='tasks'?tr('Due date','Срок сдачи'):tr('Date','Дата'),o.date||day(),'date','required min="1900-01-01" max="'+(k==='tasks'?'9999-12-31':day())+'"');
 if(['tasks','notes'].includes(k))f+='<label>'+tr('Notes','Заметки')+'<textarea name="desc" rows="4" maxlength="8000">'+esc(o.desc)+'</textarea></label>';
 if(k==='tasks'&&o.done)f+=btn('score:'+o.id,icon('grades')+tr('Record a grade for this assignment','Внести оценку за это задание'),'secondary');
 if(k==='tasks')f+='<label class="inline"><input type="checkbox" name="done" '+(o.done?'checked':'')+'>'+tr('Completed','Выполнено')+'</label>';
 if(k==='schedule')f+='<div>'+tr('Repeat weekly','Каждую неделю')+'</div><div class="choices">'+[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="days" value="${d}" ${(o.days||[weekday]).includes(d)?'checked':''}><span>${days()[d]}</span></label>`).join('')+'</div><div class="pair">'+field('start',tr('Start','Начало'),o.start||'08:00','time','required')+field('end',tr('End','Конец'),o.end||'08:50','time','required')+'</div>';
 popup(types()[k],(next?'<p>'+tr('First, add a class.','Сначала добавьте предмет.')+'</p>':'')+`<form class="form" id="entry" data-type="${k}" data-id="${id}" data-next="${next}">${f}<span class="error" role="alert"></span><div class="actions">${id?btn('delete:'+k+':'+id,tr('Delete','Удалить'),'danger'):btn('close',tr('Cancel','Отмена'),'secondary')}<button class="primary">${tr('Save','Сохранить')}</button></div></form>`)
}
function remove(k,id){
 db[k]=db[k].filter(o=>o.id!==id);
 if(k==='classes'){for(let t of ['grades','schedule','tasks'])db[t]=db[t].filter(o=>o.c!==id);selected='';course=''}
 save(tr('Deleted','Удалено'))
}
function confirmAction(action,msg){
 popup(tr('Confirm','Подтверждение'),'<p>'+msg+'</p><div class="actions">'+btn('close',tr('Cancel','Отмена'),'secondary')+btn(action,tr('Confirm','Подтвердить'),'danger')+'</div>')
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-action]')?.dataset.action;if(!a)return;
 const [act,k,id]=a.split(':');
 if(!user){
 if(busy)return;
 if(act==='language'||act==='switch'){
 const mail=$('#account').elements.namedItem('email').value;
 if(act==='language')db.lang=tr('ru','en');
 accountView(act==='switch'?!signUp:signUp,mail)}
 return}
 switch(act){
 case 'logout':return logout();
 case 'discard':return logout(true);
 case 'retry':return save(tr('Saved','Сохранено'));
 case 'move':return confirmAction('movenow',tr('Replace this account’s journal with the old browser copy and remove the old local copy after saving?', 'Заменить дневник аккаунта прежней копией из браузера и удалить локальную копию после сохранения?'));
 case 'movenow':{const d=legacy();if(!d)return modal.close();db=d;page='dashboard';course=selected='';return save(tr('Journal moved','Дневник перенесён'),d)}
 case 'menu':document.body.classList.toggle('open');return;
 case 'page':document.body.classList.remove('open');return go(k);
 case 'lang':db.lang=tr('ru','en');document.body.classList.remove('open');return save();
 case 'close':return modal.close();
 case 'add':return popup(tr('Add new','Добавить'),Object.entries(types()).map(([k,t])=>btn('new:'+k,icon(k==='classes'?'book':k)+t,'nav')).join(''));
 case 'notify':return popup(tr('Notifications','Уведомления'),pending().filter(o=>o.date<=day(1)).map(o=>taskRow(o,true)).join('')||empty(tr('Nothing due today or tomorrow.','На сегодня и завтра заданий нет.')));
 case 'class':selected=k;page='grades';render();window.scrollTo(0,0);return;
 case 'forecast':course=k;page='calc';render();window.scrollTo(0,0);return;
 case 'filter':filter=k;return render();
 case 'weekday':weekday=+k;return render();
 case 'new':case 'edit':return editor(k,id);
 case 'score':{
 let task=db.tasks.find(t=>t.id===k);editor('grades');let items=$('#entry').elements;items.namedItem('c').value=task.c;items.namedItem('name').value=task.name;items.namedItem('score').focus();return}
 case 'delete':return confirmAction('remove:'+k+':'+id,k==='classes'?tr('Delete this class and all its grades, assignments and lessons?','Удалить предмет и все его оценки, задания и уроки?'):tr('Delete this entry?','Удалить запись?'));
 case 'remove':return remove(k,id);
 case 'download':return download();
 case 'upload':$('#backup').value='';return $('#backup').click();
 case 'restore':db=backup;backup=null;page='dashboard';course=selected='';return save(tr('Backup restored','Копия загружена'));
 case 'clear':case 'demo':return confirmAction('reset:'+act,tr('This will permanently replace all journal entries. Continue?','Текущие записи журнала будут безвозвратно удалены. Продолжить?'));
 case 'reset':{
 let d=demo();for(let key of Object.keys(types()))db[key]=k==='demo'?d[key]:[];selected='';course='';page='dashboard';return save(tr('Journal updated','Журнал обновлён'))}
 }
})
document.addEventListener('input',e=>{if(e.target.closest('#estimate')){course=$('#estimate select').value;estimate()}e.target.setCustomValidity('')})
document.addEventListener('change',e=>{
 if(e.target.id==='backup')return loadBackup(e.target.files[0]);
 if(e.target.dataset.task){let t=db.tasks.find(o=>o.id===e.target.dataset.task);t.done=e.target.checked;save(t.done?tr('Assignment completed','Задание выполнено'):tr('Moved to to-do','Задание снова в работе'))}
 else if(page==='tasks'&&e.target.matches('main select')){course=e.target.value;render()}
})
document.addEventListener('submit',e=>{
 e.preventDefault();if(e.target.id==='account')return authenticate(e.target);if(!user)return;let form=e.target,data=new FormData(form),v=Object.fromEntries(data),{type:k,id,next}=form.dataset;
 Object.keys(v).forEach(n=>v[n]=v[n].trim());
 if('name' in v&&!v.name){let input=form.elements.namedItem('name');input.setCustomValidity(tr('Enter a name','Введите название'));return input.reportValidity()}
 if(form.id==='profile'){Object.assign(db,v);return save(tr('Profile saved','Профиль сохранён'))}
 const error=m=>form.querySelector('.error').textContent=m;
 if(k==='grades'){v.score=+v.score;v.max=+v.max;if(v.score>v.max)return error(tr('Points earned exceed the maximum.','Набрано больше максимума.'))}
 if(k==='tasks')v.done=data.has('done');
 if(k==='schedule'){
 v.days=data.getAll('days').map(Number);
 if(!v.days.length||v.end<=v.start)return error(tr('Choose at least one day and an end time after the start.','Выберите день и укажите время окончания позже начала.'));
 if(db.schedule.some(o=>o.id!==id&&o.start<v.end&&v.start<o.end&&o.days.some(d=>v.days.includes(d))))return error(tr('Another lesson is scheduled at this time.','Это время уже занято другим уроком.'));
 if(!v.days.includes(weekday))weekday=v.days[0]
 }
 if(k==='attendance'&&db.attendance.some(o=>o.date===v.date&&o.id!==id))return error(tr('There is already a record for this day. Edit it under Attendance.','Этот день уже отмечен. Измените запись в разделе «Посещаемость».'));
 if(id)Object.assign(db[k].find(o=>o.id===id),v);else db[k].unshift({...v,id:uid()});
 if(page==='tasks'&&k==='tasks'&&!id){course='';filter=v.done?'done':'open'}
 save(tr('Saved','Сохранено'));if(next)editor(next)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')});
let today=day();setInterval(()=>{if(user&&today!==day()&&!modal.open&&page==='dashboard'){today=day();render()}},30000)
render();
