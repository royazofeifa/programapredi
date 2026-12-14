'use strict';
const $=id=>document.getElementById(id);
const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const MONTHS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const TERRITORIES=['Costa Brava','La Tortuga','Brooklyn','La Chatarrera','La bomba','Calle Los Ortiz','Los Delfines','Pueblo Real','El Cuadrante','Filadelfia','La Cuchilla 1','La Cuchilla 2','Canta Rana','San Rafael','El Tecal','Cuadrante Damas','Estero Damas','Fátima','Parcelas Calle 1','Parcelas Calle 2','Salón Comunal 1','Salón Comunal 2','Super 2000 hacia Valeria','San Antonio de Valeria','San Miguel de Valeria','Pocares','Coco-Los Angulo','Parcelas Rio Seco','Planta Rio Seco'].map((n,i)=>`${i+1} — ${n}`);
const DEFAULT_CAPTAINS=['Adolfo A. Torres Zúñiga','Janier Y. Fonseca Fernández','Mario López Jiménez','Miguel De l. A. Méndez García','Wagner Méndez','Fernando Sánchez Sánchez','Johnny F. Castillo Perez','Roy A. Azofeifa','Adriana de Méndez Salas Rodri…'];
const PLACES=['Plaza de Pocares','Plaza de Damas','Salón del Reino','Cuadrante de Cerros (Palo de Mango)','Casetilla después de la escuela de Cerros','Casetilla de San Rafael de Cerros','Casetilla frente a La Quinta (Restaurante La Quinta)','Última parada de buses San Rafael de Cerros','Casa de la hermana Isabel','Entrada a La Tortuga','Casa familia Torres','Casa familia Wagner Méndez','Casa familia Mario López','Casa familia Johnny Castillo','Frente a las piscinas El Tucán','Restaurante El Tucán','Entrada a Los Ortiz','Casa hermana Vilma','Entrada a Río Seco','Entrada a Los Angulo (junto a la casetilla)','Cantarrana (junto a la plaza)'];
const COLORS=[['#53667f','#e2e9f0'],['#24693c','#c3eccf'],['#b17c00','#fff0b6'],['#14639e','#b9ddfa'],['#397146','#cce9ce'],['#a73c50','#f8ccd9'],['#67449e','#e3d8fa']];
const STORAGE='costanera-programa-v1';
const blankRow=(i)=>({mode:i===0?'hidden':'assigned',captain:'',place:'',territory:'',time:''});
const fresh=()=>DAYS.map((_,i)=>blankRow(i));
function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function parseDate(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)}
function addDays(d,n){const v=new Date(d);v.setDate(v.getDate()+n);return v}
function monday(d){return addDays(d,-((d.getDay()+6)%7))}
function weekText(d){const e=addDays(d,6);return d.getFullYear()!==e.getFullYear()?`Del ${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()} al ${e.getDate()} de ${MONTHS[e.getMonth()]} de ${e.getFullYear()}`:d.getMonth()===e.getMonth()?`Del ${d.getDate()} al ${e.getDate()} de ${MONTHS[e.getMonth()]}`:`Del ${d.getDate()} de ${MONTHS[d.getMonth()]} al ${e.getDate()} de ${MONTHS[e.getMonth()]}`}
function example(){return [blankRow(0),{mode:'assigned',captain:DEFAULT_CAPTAINS[2],place:PLACES[6],territory:TERRITORIES[13],time:'9:00 a. m.'},...Array.from({length:3},()=>({...blankRow(1),mode:'group'})),{mode:'assigned',captain:DEFAULT_CAPTAINS[3],place:'Restaurante El Tucán',territory:TERRITORIES[7],time:'4:00 p. m.'},{mode:'assigned',captain:DEFAULT_CAPTAINS[4],place:'Salón del Reino',territory:TERRITORIES[6],time:'Después de la reunión'}]}
function validRows(v){return Array.isArray(v)&&v.length===7&&v.every(r=>r&&['hidden','assigned','group'].includes(r.mode)&&['captain','place','territory','time'].every(k=>typeof r[k]==='string'&&r[k].length<=500))}
function validData(d){return d&&Array.isArray(d.captains)&&d.captains.length<=200&&d.captains.every(s=>typeof s==='string'&&s.length>0&&s.length<=150)&&d.weeks&&typeof d.weeks==='object'&&Object.entries(d.weeks).every(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&validRows(v))}
let data={captains:[...DEFAULT_CAPTAINS],weeks:{'2026-12-14':example()}};
try{const raw=localStorage.getItem(STORAGE);if(raw){const parsed=JSON.parse(raw);if(validData(parsed))data=parsed}}catch(e){console.warn('No se pudo leer almacenamiento local',e)}
let current=dateKey(monday(new Date()));let rows=[];
function save(){data.weeks[current]=rows;try{localStorage.setItem(STORAGE,JSON.stringify(data));$('save-state').textContent='Guardado en este navegador'}catch(e){$('save-state').textContent='No se pudo guardar: exporte un respaldo.'}}
function openWeek(d){current=dateKey(monday(d));rows=data.weeks[current]||fresh();$('from').value=current;$('to').value=dateKey(addDays(parseDate(current),6));$('week-label').textContent=weekText(parseDate(current))+' · Semana de lunes a domingo';renderEditor();save();draw()}
function option(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o}
function selectField(items,value,label){const el=document.createElement('select');el.setAttribute('aria-label',label);for(const [v,t] of items)el.append(option(v,t));if(value&&!items.some(([v])=>v===value))el.append(option(value,value));el.value=value;return el}
function inputField(value,label,list){const el=document.createElement('input');el.type='text';el.maxLength=500;el.value=value;el.setAttribute('aria-label',label);el.placeholder=list?'Seleccione o escriba…':'Escriba la hora…';if(list)el.setAttribute('list',list);return el}
// Native dropdown plus a dedicated free-text field. The stored value remains a string,
// so existing weeks and JSON backups are compatible with v1.0.
function placeField(r,i){
  const wrap=document.createElement('div'); wrap.className='place-field';
  const customValue='__custom_place__';
  const isKnown=PLACES.includes(r.place);
  const select=selectField([['','— Seleccionar lugar —'],...PLACES.map(p=>[p,p]),[customValue,'Otro lugar (escribir manualmente)']],isKnown?r.place:r.place?customValue:'',DAYS[i]+' punto de encuentro');
  select.className='place-select';
  const input=inputField(isKnown?'':r.place,DAYS[i]+' punto de encuentro personalizado');
  input.className='place-custom'; input.placeholder='Otro lugar: escriba aquí…';
  select.disabled=input.disabled=r.mode!=='assigned';
  function changed(){save();$('message').textContent='Cambios guardados. Puede actualizar la imagen.'}
  select.addEventListener('change',()=>{
    if(select.value===customValue){r.place=input.value;input.focus()}
    else {r.place=select.value;input.value=''}
    changed();
  });
  input.addEventListener('input',()=>{select.value=customValue;r.place=input.value;changed()});
  wrap.append(select,input);return wrap;
}
function renderEditor(){
 const body=$('rows');body.replaceChildren();
 rows.forEach((r,i)=>{
  const tr=document.createElement('tr');tr.style.setProperty('--day',COLORS[i][0]);
  const day=document.createElement('td');day.textContent=`${DAYS[i]} ${addDays(parseDate(current),i).getDate()}`;tr.append(day);
  const fields=[['mode','Actividad',selectField([['hidden','Ocultar día'],['assigned','Asignación'],['group','Predicación por grupo']],r.mode,DAYS[i]+' actividad')],['captain','Capitán',selectField([['','— Seleccionar —'],...data.captains.map(n=>[n,n])],r.captain,DAYS[i]+' capitán')],['place','Punto de encuentro',placeField(r,i)],['territory','Territorio',selectField([['','— Seleccionar —'],...TERRITORIES.map(t=>[t,t])],r.territory,DAYS[i]+' territorio')],['time','Hora',inputField(r.time,DAYS[i]+' hora')]];
  fields.forEach(([key,label,el])=>{const td=document.createElement('td');td.dataset.label=label;td.append(el);tr.append(td);if(key==='place')return;if(key!=='mode')el.disabled=r.mode!=='assigned';el.addEventListener(key==='time'?'input':'change',()=>{r[key]=el.value;save();if(key==='mode')renderEditor();$('message').textContent='Cambios guardados. Puede actualizar la imagen.'})});body.append(tr)
 });$('captain-list').value=data.captains.join('\n')
}

// The poster is rendered directly on a canvas; no network requests, screenshot libraries, or external fonts.
const canvas=$('poster'),ctx=canvas.getContext('2d');
function rect(x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill()}
function grad(x,y,w,h,a,b){const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function text(s,x,y,w,maxSize,color='#10243a',weight=700,maxLines=2,italic=false){s=String(s||'—');let size=maxSize,lines=[];const set=()=>ctx.font=`${italic?'italic ':''}${weight} ${size}px Arial, sans-serif`;function wrap(){const result=[];let line='';for(const word of s.split(/\s+/)){if(!word)continue;const candidate=line?line+' '+word:word;if(ctx.measureText(candidate).width<=w){line=candidate}else{if(line)result.push(line);line=word}}if(line)result.push(line);return result}while(size>12){set();lines=wrap();if(lines.length<=maxLines&&lines.every(l=>ctx.measureText(l).width<=w))break;size--}set();if(!lines.length)lines=[s];if(lines.length>maxLines){lines=[s];}ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';const lineHeight=size*1.10;lines.forEach((l,i)=>ctx.fillText(l,x,y+(i-(lines.length-1)/2)*lineHeight,w));}
function wave(y,amplitude,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(450,y+amplitude,1200,y-amplitude,1800,y);ctx.lineTo(1800,canvas.height);ctx.lineTo(0,canvas.height);ctx.closePath();ctx.fill()}
function draw(){const visible=rows.map((r,i)=>({...r,i})).filter(r=>r.mode!=='hidden');const H=Math.max(1013,365+visible.length*90+120);canvas.width=1800;canvas.height=H;ctx.fillStyle=grad(0,0,1800,H,'#cae7fc','#f5fbff');ctx.fillRect(0,0,1800,H);ctx.fillStyle='#ffffff80';ctx.beginPath();ctx.moveTo(0,115);ctx.bezierCurveTo(450,-90,1250,115,1800,20);ctx.lineTo(1800,320);ctx.lineTo(0,320);ctx.closePath();ctx.fill();wave(H-92,64,'#91d2fc');wave(H-48,80,grad(0,H-80,1800,80,'#1574b3','#073d78'));
text('Costanera-Paquita, Punt. (5314)',900,43,1250,44,'#092d54',800,1);ctx.fillStyle='#0a3159';ctx.fillRect(280,50,220,4);ctx.fillRect(1300,50,220,4);
rect(66,86,1668,88,44,grad(0,86,1800,88,'#06264a','#0b3e75'));text('PROGRAMA SEMANAL DE PREDICACIÓN COSTANERA PAQUITA',900,130,1600,49,'#fff',800,1);
rect(300,185,1200,64,32,'#b1dffa');text('1 Tim. 2:7 “Para dar testimonio fui nombrado predicador”',900,217,1150,38,'#092c50',700,1,true);
rect(370,264,1060,88,44,grad(370,264,1060,88,'#ffe57b','#ffd21d'));text(weekText(parseDate(current)),900,308,1000,61,'#081b30',800,2);
const xs=[20,290,605,1135,1490,1780], top=380, header=72;const rh=visible.length?Math.min(102,(H-top-header-95)/visible.length):90;
rect(xs[0],top,xs[5]-xs[0],header+rh*Math.max(1,visible.length),19,'#fff');ctx.save();ctx.beginPath();ctx.roundRect(xs[0],top,xs[5]-xs[0],header+rh*Math.max(1,visible.length),19);ctx.clip();
const headers=['DÍA','CAPITÁN','PUNTO DE ENCUENTRO','TERRITORIO','HORA'];for(let j=0;j<5;j++){ctx.fillStyle=grad(xs[j],top,xs[j+1]-xs[j],header,'#104b82','#062a50');ctx.fillRect(xs[j]+1,top,xs[j+1]-xs[j]-2,header);text(headers[j],(xs[j]+xs[j+1])/2,top+header/2,xs[j+1]-xs[j]-18,37,'#fff',800,1)}
visible.forEach((r,i)=>{const y=top+header+i*rh;const [dark,light]=COLORS[r.i];ctx.fillStyle=dark;ctx.fillRect(xs[0]+1,y+2,xs[1]-xs[0]-2,rh-4);text(DAYS[r.i].toUpperCase(),(xs[0]+xs[1])/2,y+rh/2,xs[1]-xs[0]-16,42,'#fff',800,1);if(r.mode==='group'){ctx.fillStyle=light;ctx.fillRect(xs[1]+1,y+2,xs[5]-xs[1]-2,rh-4);text('Predicación por grupo',(xs[1]+xs[5])/2,y+rh/2,xs[5]-xs[1]-30,42,'#101e27',700,1)}else{[r.captain,r.place,r.territory,r.time].forEach((s,j)=>{const k=j+1;ctx.fillStyle=light;ctx.fillRect(xs[k]+1,y+2,xs[k+1]-xs[k]-2,rh-4);text(s,(xs[k]+xs[k+1])/2,y+rh/2,xs[k+1]-xs[k]-22,38,'#101b26',700,2)})}});if(!visible.length)text('No hay días visibles',900,top+header+45,1500,36);ctx.restore();ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(xs[0],top,xs[5]-xs[0],header+rh*Math.max(1,visible.length),19);ctx.stroke();}
function imageName(){return `programa-predicacion-${current}.png`}
function saveBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('from').addEventListener('change',()=>{if($('from').value)openWeek(parseDate($('from').value))});$('to').addEventListener('change',()=>{if($('to').value)openWeek(parseDate($('to').value))});$('prev').onclick=()=>openWeek(addDays(parseDate(current),-7));$('next').onclick=()=>openWeek(addDays(parseDate(current),7));$('today').onclick=()=>openWeek(new Date());
$('copy-prev').onclick=()=>{const previous=data.weeks[dateKey(addDays(parseDate(current),-7))];if(!previous){alert('No existe un programa guardado para la semana anterior.');return}if(confirm('¿Reemplazar las asignaciones de esta semana con las de la anterior?')){rows=structuredClone(previous);save();renderEditor();draw()}};
$('example').onclick=()=>{if(confirm('¿Cargar las asignaciones de ejemplo del 14 al 20 de diciembre de 2026? Se reemplazará esa semana.')){data.weeks['2026-12-14']=example();openWeek(parseDate('2026-12-14'))}};
$('clear').onclick=()=>{if(confirm('¿Limpiar las asignaciones de esta semana?')){rows=fresh();save();renderEditor();draw()}};
$('save-captains').onclick=()=>{const names=[...new Set($('captain-list').value.split('\n').map(s=>s.trim()).filter(Boolean))];if(names.length>200||names.some(n=>n.length>150)){alert('Máximo 200 nombres, de hasta 150 caracteres.');return}data.captains=names;save();renderEditor()};$('reset-captains').onclick=()=>{if(confirm('¿Restaurar la lista inicial de capitanes?')){data.captains=[...DEFAULT_CAPTAINS];save();renderEditor()}};
$('create').onclick=()=>{draw();$('message').textContent='Imagen actualizada y lista para compartir.'};$('download').onclick=()=>{draw();canvas.toBlob(blob=>{if(blob)saveBlob(blob,imageName())},'image/png')};
if(navigator.share&&navigator.canShare){$('share').hidden=false;$('share').onclick=()=>{draw();canvas.toBlob(async blob=>{if(!blob)return;const file=new File([blob],imageName(),{type:'image/png'});try{if(navigator.canShare({files:[file]}))await navigator.share({files:[file],title:'Programa semanal de predicación'});else saveBlob(blob,imageName())}catch(e){if(e.name!=='AbortError')saveBlob(blob,imageName())}},'image/png')}}
$('backup').onclick=()=>{save();saveBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'respaldo-programa-predicacion.json')};$('restore').onclick=()=>$('file').click();$('file').onchange=async()=>{const file=$('file').files[0];if(!file)return;try{if(file.size>5*1024*1024)throw Error('Archivo demasiado grande');const imported=JSON.parse(await file.text());if(!validData(imported))throw Error('Formato no válido');if(confirm('¿Reemplazar todos los programas y la lista de capitanes guardados en este navegador?')){data=imported;openWeek(parseDate(current));$('message').textContent='Respaldo importado correctamente.'}}catch(e){alert('No se pudo importar el respaldo: '+e.message)}finally{$('file').value=''}};
openWeek(parseDate(current));
