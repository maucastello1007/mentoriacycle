// Organização aditiva baseada em MENTORIA DE IMPLEMENTAÇÃO CYCLE (01/12/2026).
const implementationPhases=[['alignment','Alinhamento'],['implementation','Implementação'],['launch','Lançamento'],['scale','Escala']];
const implementationSteps=[
 {key:'alignment-interview',phase:'alignment',label:'Etapa 1 · Entrevista inicial',aliases:['Diagnóstico','Entrevista inicial'],tasks:[
  ['clinic-video','Enviar vídeo da clínica em primeira pessoa','Tarefa do dentista',''],
  ['clinic-photos','Enviar fotos de todos os cômodos da clínica','Tarefa do dentista',''],
  ['program-name','Criação do nome do programa preventivo','Minha entrega',''],
  ['preventive-journey','Criação da Jornada Preventiva','Minha entrega','']
 ]},
 {key:'alignment-approval',phase:'alignment',label:'Etapa 2 · Aprovação do programa',aliases:['Plano individual','Aprovação do programa'],tasks:[
  ['prelaunch-stationery','Envio da papelaria para pré-lançamento','Minha entrega','Enviar quadros, cartaz, display e questionários.'],
  ['physical-mockup','Mostrar mockup dos materiais físicos','Minha entrega','']
 ]},
 {key:'implementation-preparation',phase:'implementation',label:'Etapa 1 · Preparação da clínica',aliases:['Materiais de divulgação','Pré-lançamento / Buzz'],tasks:[
  ['record-videos','Gravação de vídeos','Tarefa do dentista','Usar as três sugestões no Drive.'],
  ['instagram','Mudanças no Instagram','Tarefa do dentista','Se necessário.'],
  ['clinic-materials','Colocação do material na clínica','Tarefa do dentista',''],
  ['prelaunch-questionnaire','Questionário de pré-lançamento','Tarefa do dentista','Orientação do anexo: https://vimeo.com/1243697598/00b15a36cd?share=copy&fl=sv&fe=ci'],
  ['co','C.O. - Não abrir','Minha entrega','Item mantido com a descrição do anexo.'],
  ['define-journey','Definição da jornada','Minha entrega',''],
  ['define-prices','Definição de valores','Minha entrega',''],
  ['route-map','Mapeamento de percurso','Minha entrega','']
 ]},
 {key:'implementation-program',phase:'implementation',label:'Etapa 2 · Estrutura do programa',aliases:['Execução dos protocolos','Estrutura do programa'],tasks:[
  ['protocols','Definição dos protocolos','A definir',''],
  ['negotiations','Definição das negociações','A definir',''],
  ['payment-methods','Definição das formas de pagamento','A definir',''],
  ['prevention-plans','Definição dos planos de prevenção','A definir',''],
  ['anamnesis','Envio de anamnese','Tarefa do dentista',''],
  ['create-stationery','Criação da papelaria','Minha entrega','']
 ]},
 {key:'launch-activation',phase:'launch',label:'Etapa 1 · Campanhas de ativação',aliases:['Lançamento','Campanhas de ativação'],tasks:[
  ['prevention-day','Prevenção Day - Apresentação do programa preventivo','A definir',''],
  ['year-end','Campanha de final de ano','A definir',''],
  ['commemorative-dates','Datas comemorativas','A definir',''],
  ['patient-birthday','Aniversário do paciente','A definir',''],
  ['questionnaire-invite','Convite do preenchimento dos questionários','A definir','']
 ]},
 {key:'launch-feedback',phase:'launch',label:'Etapa 2 · Feedback das profilaxias',aliases:['Coleta de feedback das profilaxias'],tasks:[
  ['prophylaxis-feedback','Coleta de feedback das profilaxias','A definir','']
 ]},
 {key:'scale-data',phase:'scale',label:'Etapa 1 · Análise de dados',aliases:['Análise de dados'],tasks:[
  ['data-analysis','Análise de dados','A definir','Acompanhar faturamento, pacientes, retornos, negativas e objeções.']
 ]},
 {key:'scale-campaigns',phase:'scale',label:'Etapa 2 · Campanhas de escala',aliases:['Campanhas de escala'],tasks:[
  ['schools','Campanhas de escala em escolas','A definir',''],
  ['companies','Campanhas de escala em empresas','A definir',''],
  ['gyms','Campanhas de escala em academias','A definir',''],
  ['relationships','Campanhas de escala por relacionamentos','A definir','']
 ]}
];
const normalizeImplementationTitle=text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^\s*\d+[.)]\s*/,'').replace(/[^a-z0-9]+/g,' ').trim();
function organizeImplementationList(list){
 for(const item of list){
  if(item.cycleImplementationStep)continue;
  const spec=implementationSteps.find(step=>step.aliases.some(alias=>normalizeImplementationTitle(alias)===normalizeImplementationTitle(item.name)));
  if(spec){item.cycleImplementationStep=spec.key;item.cycleImplementationPhase=spec.phase}
 }
 for(const spec of implementationSteps){
  let target=list.find(item=>item.cycleImplementationStep===spec.key);
  if(!target){target=stage(spec.label);target.cycleImplementationStep=spec.key;target.cycleImplementationPhase=spec.phase;if(spec.key==='alignment-interview'&&typeof freshDiagnostic==='function')target.diagnostic=freshDiagnostic();list.push(target)}
  for(const [key,title,owner,instructions] of spec.tasks){
   const templateKey='cycle-implementation-2026-12-'+key;
   const existing=list.flatMap(item=>item.tasks||[]).find(task=>task.cycleImplementationKey===templateKey||normalizeImplementationTitle(task.title)===normalizeImplementationTitle(title));
   if(existing){if(!existing.cycleImplementationKey)existing.cycleImplementationKey=templateKey;continue}
   target.tasks.push({id:uid(),title,owner,date:'',done:false,notes:'',attachments:[],instructions,released:false,cycleImplementationKey:templateKey});
  }
 }
}
function installImplementationPlans(){
 if(state.cycleImplementationPlanVersion===1)return false;
 for(const list of [state.model,...state.people.map(person=>person.stages)])organizeImplementationList(list);
 state.cycleImplementationPlanVersion=1;return true;
}
function implementationPhaseFor(item){return implementationPhases.some(([key])=>key===item?.cycleImplementationPhase)?item.cycleImplementationPhase:'history'}
function showImplementationPhase(key){const first=stages().find(item=>implementationPhaseFor(item)===key);if(first){selected=first.id;render()}}
function setImplementationOwner(id,value){if(!['Minha entrega','Tarefa do dentista','A definir'].includes(value))return;const task=localTask(id);if(task){task.owner=value;save();render()}}
const previousImplementationExtras=taskExtras;
taskExtras=function(task){const html=previousImplementationExtras(task);if(!task.cycleImplementationKey)return html;return `<div style="margin-top:12px;text-decoration:none"><label for="implementation-owner-${task.id}">Responsável</label><select id="implementation-owner-${task.id}" onchange="setImplementationOwner('${task.id}',this.value)">${['Minha entrega','Tarefa do dentista','A definir'].map(owner=>`<option ${task.owner===owner?'selected':''}>${owner}</option>`).join('')}</select>${task.instructions?`<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(task.instructions)}</p>`:''}</div>`+html};
const beforeImplementationRender=render;
render=function(){
 // The first cloud render runs after the cloud save handler is installed.
 // Persist the additive organization through the existing versioned save flow.
 if(installImplementationPlans())save();
 beforeImplementationRender();
 if(view!=='model'&&view!=='person')return;
 const active=implementationPhaseFor(current()),list=stages();
 const tabs=Array.from(document.querySelectorAll('#app .tabs')).find(el=>el.querySelector('button[draggable="true"]'));
 if(!tabs)return;
 const available=implementationPhases.filter(([key])=>list.some(item=>implementationPhaseFor(item)===key));
 if(list.some(item=>implementationPhaseFor(item)==='history'))available.push(['history','Outras etapas e histórico']);
 const nav=document.createElement('nav');nav.className='tabs implementation-phases';nav.setAttribute('aria-label','Fases da mentoria');
 nav.innerHTML=available.map(([key,name])=>`<button class="${key===active?'active':''}" aria-pressed="${key===active}" onclick="showImplementationPhase('${key}')">${esc(name)}</button>`).join('');tabs.before(nav);
 const items=Array.from(tabs.querySelectorAll('button[draggable="true"]'));
 items.forEach((button,index)=>{const item=list[index];if(!item)return;button.hidden=implementationPhaseFor(item)!==active;const spec=implementationSteps.find(step=>step.key===item.cycleImplementationStep);if(spec){const duplicates=list.filter(s=>s.cycleImplementationStep===spec.key).length;button.textContent=spec.label+(duplicates>1?' · '+item.name:'');button.title='Etapa cadastrada: '+item.name}});
 const info=document.createElement('p');info.className='muted';info.textContent='Fases organizadas conforme a mentoria CYCLE. As perguntas, respostas e tarefas anteriores permanecem nas etapas cadastradas.';nav.before(info);
};
