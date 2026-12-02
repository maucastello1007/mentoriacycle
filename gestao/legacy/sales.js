const salesQuestions=[
['Situação atual','Como funciona a prevenção no seu consultório hoje?'],
['Situação atual','Qual é o perfil dos seus pacientes e como está sua agenda?'],
['Desafios','Qual é sua maior dificuldade para estruturar ou manter um programa preventivo?'],
['Desafios','O que você já tentou e quais resultados teve?'],
['Desafios','Como essa dificuldade afeta sua rotina, seus pacientes e os resultados do consultório?'],
['Objetivos','O que você gostaria de alcançar com um programa preventivo?'],
['Objetivos','Que resultado faria você considerar a mentoria um bom investimento?'],
['Objetivos','Em quanto tempo você gostaria de colocar esse programa em funcionamento?'],
['Momento e compromisso','Por que você está buscando ajuda agora?'],
['Momento e compromisso','Quanto tempo você e sua equipe conseguem dedicar à implantação?'],
['Momento e compromisso','Quem participaria da execução e quais recursos já estão disponíveis?'],
['Expectativas','O que você espera de mim durante a mentoria Cycle?'],
['Expectativas','Qual tipo de acompanhamento ajuda você a colocar um plano em prática?'],
['Investimento e decisão','Você já definiu um orçamento para a mentoria e para implantar o programa?'],
['Investimento e decisão','Além de você, alguém participa dessa decisão?'],
['Investimento e decisão','O que você precisa esclarecer para decidir se a Cycle faz sentido para você?'],
['Próximos passos','Se decidirmos seguir, quando você gostaria de começar?'],
['Próximos passos','Qual é o próximo passo combinado e quando vamos retomá-lo?']
];
// Perguntas do roteiro Reunião de Vendas · Maurício Castello (CYCLE), recebido em 01/12/2026.
// Chaves permanentes evitam reinserir perguntas editadas ao reabrir uma reunião.
const salesPlaybookQuestions=[
 [
  "Apresentação e conexão",
  "Tudo bem? Você me escuta bem?"
 ],
 [
  "Apresentação e conexão",
  "Você está falando de onde?"
 ],
 [
  "Apresentação e conexão",
  "Você está no consultório agora ou em casa?"
 ],
 [
  "Estado atual",
  "Como funciona o seu consultório hoje? Você atende sozinho ou tem equipe?"
 ],
 [
  "Estado atual",
  "Quantos pacientes você tem na base, mais ou menos? E quantos desses voltam com frequência?"
 ],
 [
  "Estado atual",
  "Quantas profilaxias ou consultas de manutenção você faz por mês?"
 ],
 [
  "Estado atual",
  "Hoje o seu faturamento depende mais de paciente novo ou de paciente que retorna?"
 ],
 [
  "Estado atual",
  "Qual é a sua maior dificuldade atualmente com prevenção e retorno de pacientes?"
 ],
 [
  "Estado atual",
  "Há quanto tempo você enfrenta isso?"
 ],
 [
  "Estado atual",
  "O que você já tentou fazer para resolver? Já fez algum curso, inclusive o STOP?"
 ],
 [
  "Aprofundar a dor",
  "Por que você acredita que ainda não conseguiu resolver?"
 ],
 [
  "Aprofundar a dor",
  "Como isso impacta o seu consultório e a sua rotina? Você sente que precisa trabalhar cada vez mais para faturar o mesmo?"
 ],
 [
  "Aprofundar a dor",
  "O que você deixa de conquistar por conta disso?"
 ],
 [
  "Aprofundar a dor",
  "Se continuar assim pelos próximos dois anos, como imagina que estará o seu consultório?"
 ],
 [
  "Estado desejado",
  "Qual seria o cenário ideal para o seu consultório?"
 ],
 [
  "Estado desejado",
  "O que você gostaria de conquistar nos próximos 6 a 12 meses? Em faturamento recorrente, em agenda, em equipe?"
 ],
 [
  "Estado desejado",
  "O que mudaria na sua vida se alcançasse esse resultado?"
 ],
 [
  "Estado desejado",
  "Por que essa conquista é importante para você?"
 ],
 [
  "Necessidade e comprometimento",
  "Na sua visão, o que falta para chegar nesse resultado?"
 ],
 [
  "Necessidade e comprometimento",
  "Você acredita que consegue alcançar isso sozinho?"
 ],
 [
  "Recapitulação do diagnóstico",
  "Dr. [NOME], deixa eu ver se entendi. Hoje você tem [BASE DE PACIENTES] na base, faz em média [PROFILAXIAS/MÊS] e enfrenta principalmente [DIFICULDADE]. Você já tentou resolver com [TENTATIVA], mas ainda não chegou ao resultado que deseja. E o que você busca é [CENÁRIO DESEJADO], principalmente porque isso permitiria [CONQUISTA A] e [CONQUISTA B]. É isso mesmo?"
 ],
 [
  "Antecipação de objeções",
  "Você tem disponibilidade para dedicar algumas horas por semana à construção do seu programa de prevenção?"
 ],
 [
  "Antecipação de objeções",
  "Está disposto a executar e aplicar no consultório o que for necessário, mesmo quando surgirem dificuldades com a equipe ou com os pacientes?"
 ],
 [
  "Antecipação de objeções",
  "Tem coragem para sair da zona de conforto, mudar a forma como você comunica e cobra a prevenção e fazer coisas que talvez nunca tenha feito antes?"
 ],
 [
  "Combinado",
  "Fechado? Posso contar com o seu sim ou não?"
 ],
 [
  "Apresentação do método",
  "Dr. [NOME], de tudo o que eu te mostrei, o que mais fez sentido para o seu consultório?"
 ],
 [
  "Investimento e fechamento",
  "De 0 a 10, o quanto a CYCLE faz sentido para o momento do seu consultório?"
 ],
 [
  "Investimento e fechamento",
  "O que faltou para ser 10?"
 ],
 [
  "Investimento e fechamento",
  "Como a gente combinou lá no começo: faz sentido para você?"
 ],
 [
  "Investimento e fechamento",
  "Prefere à vista ou no cartão?"
 ],
 [
  "Objeções · Esposa ou sócio",
  "O valor que eu apresentei está dentro do orçamento de vocês?"
 ],
 [
  "Objeções · Esposa ou sócio",
  "E você, conhecendo [ELA/ELE], o que acredita que [ela/ele] iria falar?"
 ],
 [
  "Objeções · Esposa ou sócio",
  "Mas da sua parte, você está fechado?"
 ],
 [
  "Objeções · Esposa ou sócio",
  "O que você tinha em mente? Qual média de parcela estaria dentro da sua realidade hoje?"
 ],
 [
  "Objeções · Pensar e fazer contas",
  "Seria em que, exatamente?"
 ],
 [
  "Objeções · Comparar propostas",
  "Tem alguma coisa que você gostaria de ouvir que eu não te falei aqui na nossa reunião?"
 ],
 [
  "Objeções · Comparar propostas",
  "Então, se você gostou de tudo, por que ainda quer fazer essas outras reuniões?"
 ],
 [
  "Objeções · Investimento",
  "Você pretendia fazer à vista ou parcelado no cartão?"
 ],
 [
  "Objeções · Investimento",
  "Quando você fala que o valor está acima, seria o valor total ou o valor da parcela de [R$ X]?"
 ],
 [
  "Objeções · Investimento",
  "Então é somente isso que está impactando a sua entrada, o valor do investimento?"
 ],
 [
  "Objeções · Investimento",
  "Se eu fizer isso e conseguir uma condição melhor, a gente avança com a sua entrada agora?"
 ],
 [
  "Objeções · Agenda e disponibilidade",
  "O que exatamente você precisa organizar?"
 ],
 [
  "Objeções · Agenda e disponibilidade",
  "Qual compromisso hoje dificultaria a sua dedicação?"
 ],
 [
  "Objeções · Agenda e disponibilidade",
  "Quantas horas por semana você conseguiria dedicar ao projeto?"
 ],
 [
  "Objeções · Agenda e disponibilidade",
  "Com essa disponibilidade, você acredita que conseguiria começar?"
 ],
 [
  "Objeções · Agenda e disponibilidade",
  "Se a gente adaptar o planejamento à sua rotina de atendimentos, você se sente preparado para avançar?"
 ],
 [
  "Objeções · Cursos anteriores",
  "O que te impediu de colocar em prática?"
 ]
].map(([group,text],index)=>({sourceKey:'cycle-sales-playbook-2026-12-'+String(index+1).padStart(2,'0'),group,text}));
const normalizeSalesQuestion=text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function ensureSalesPlaybook(meeting){
 let changed=false;
 if(!Array.isArray(meeting.questions)){meeting.questions=[];changed=true}
 if(!meeting.questions.length){meeting.questions=salesQuestions.map(([group,text])=>({id:uid(),group,text,answer:''}));changed=true}
 for(const item of salesPlaybookQuestions){
  const existing=meeting.questions.find(q=>q.sourceKey===item.sourceKey||normalizeSalesQuestion(q.text)===normalizeSalesQuestion(item.text));
  if(existing){if(!existing.sourceKey){existing.sourceKey=item.sourceKey;changed=true}continue}
  meeting.questions.push({id:uid(),...item,answer:''});changed=true;
 }
 return changed;
}
state.salesMeetings??=[];let selectedSales=null;
function salesMeeting(){return state.salesMeetings.find(m=>m.id===selectedSales)}
function openSales(id){selectedSales=id;const meeting=salesMeeting();if(meeting&&ensureSalesPlaybook(meeting))save();go('sales')}
function updateSales(field,value){const m=salesMeeting();if(!m)return;m[field]=value;try{save();salesSaved('Salvo neste navegador.')}catch{salesSaved('Não foi possível salvar. Copie suas anotações e exporte um backup.')}}
function salesSaved(text){const e=document.getElementById('sales-save-status');if(e)e.textContent=text}
function updateSalesAnswer(id,value){const q=salesMeeting()?.questions.find(q=>q.id===id);if(!q)return;q.answer=value;try{save();salesSaved('Salvo neste navegador.')}catch{salesSaved('Não foi possível salvar. Exporte um backup.')}}
async function addSalesMeeting(){const name=await cyclePrompt('Nome do dentista');if(!name?.trim())return;const m={id:uid(),name:name.trim(),city:'',date:'',status:'Agendada',notes:'',nextContact:'',questions:salesQuestions.map(([group,text])=>({id:uid(),group,text,answer:''}))};ensureSalesPlaybook(m);state.salesMeetings.push(m);save();openSales(m.id)}
async function addSalesQuestion(){const text=await cyclePrompt('Qual pergunta deseja adicionar?');if(!text?.trim())return;salesMeeting().questions.push({id:uid(),group:'Perguntas adicionais',text:text.trim(),answer:''});save();render()}
async function editSalesQuestion(id){const q=salesMeeting().questions.find(q=>q.id===id),text=await cyclePrompt('Editar pergunta',q.text);if(!text?.trim())return;q.text=text.trim();save();render()}
function salesPage(){const m=salesMeeting();let html=`<header><div><div class="tag">Cycle · Conversas com novos dentistas</div><h2>Reuniões de venda</h2><p class="muted">Conheça o dentista, avalie a compatibilidade com a mentoria e combine os próximos passos.</p></div><div class="row"><button onclick="backup()">Exportar backup</button><button class="primary" onclick="addSalesMeeting()">+ Nova reunião</button></div></header>`;
if(!m)return html+`<section class="card"><h3>Suas reuniões</h3>${state.salesMeetings.length?state.salesMeetings.map(m=>`<div class="task"><div style="flex:1"><strong>${esc(m.name)}</strong><p class="muted">${esc(m.city||'Cidade não informada')} · ${esc(m.status)} ${m.date?'· '+esc(m.date.split('-').reverse().join('/')):''}</p></div><button onclick="openSales('${m.id}')">Abrir reunião →</button></div>`).join(''):'<div class="empty">Cadastre uma reunião para registrar o dentista, a cidade e as respostas do roteiro.</div>'}</section>`;
html+=`<div class="row" style="margin-top:20px"><button onclick="selectedSales=null;render()">← Todas as reuniões</button><small id="sales-save-status" role="status" class="muted">Preenchimento com salvamento automático neste navegador.</small></div><section class="card"><h3>Dados da reunião</h3><div class="grid"><div><label for="sales-name">Nome do dentista</label><input id="sales-name" style="width:100%" value="${esc(m.name)}" oninput="updateSales('name',this.value)"></div><div><label for="sales-city">Cidade / UF</label><input id="sales-city" style="width:100%" placeholder="Ex.: Cuiabá / MT" value="${esc(m.city)}" oninput="updateSales('city',this.value)"></div><div><label for="sales-date">Data da reunião</label><input id="sales-date" type="date" value="${esc(m.date)}" onchange="updateSales('date',this.value)"></div><div><label for="sales-status">Andamento</label><select id="sales-status" onchange="updateSales('status',this.value)">${['Agendada','Realizada','Proposta enviada','Em negociação','Fechada','Não avançou'].map(s=>`<option ${m.status===s?'selected':''}>${s}</option>`).join('')}</select></div></div></section>`;
for(const group of new Set(m.questions.map(q=>q.group))){html+=`<section class="card"><h3>${esc(group)}</h3>${m.questions.filter(q=>q.group===group).map(q=>`<div style="margin:20px 0"><div class="row"><label style="flex:1" for="sales-answer-${q.id}">${esc(q.text)}</label><button onclick="editSalesQuestion('${q.id}')">Editar pergunta</button></div><textarea id="sales-answer-${q.id}" style="min-height:90px" placeholder="Registre a resposta do dentista…" oninput="updateSalesAnswer('${q.id}',this.value)">${esc(q.answer)}</textarea></div>`).join('')}</section>`}
return html+`<button onclick="addSalesQuestion()">+ Adicionar pergunta</button><section class="card"><label for="sales-notes">Suas anotações e próximos passos</label><textarea id="sales-notes" oninput="updateSales('notes',this.value)" placeholder="Registre sua avaliação, proposta e combinados…">${esc(m.notes)}</textarea><label style="margin-top:18px" for="sales-next">Data do próximo contato</label><input id="sales-next" type="date" value="${esc(m.nextContact)}" onchange="updateSales('nextContact',this.value)"></section>`}
const beforeSalesRender=render;render=function(){beforeSalesRender();const nav=document.getElementById('nav');nav.innerHTML=`<button class="${view==='sales'?'active':''}" onclick="selectedSales=null;go('sales')">∞ Reuniões de venda</button>`+nav.innerHTML;if(view==='sales')document.getElementById('app').innerHTML=salesPage()};
save();
