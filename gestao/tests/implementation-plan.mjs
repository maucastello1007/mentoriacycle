import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {randomUUID} from 'node:crypto';
const stage=name=>({id:randomUUID(),name,goal:'',notes:'',tasks:[]});
const oldStages=['Diagnóstico','Plano individual','Materiais de divulgação','Pré-lançamento / Buzz','Lançamento','Execução dos protocolos','Minha etapa própria'].map(stage);
oldStages[0].goal='Objetivo antigo';oldStages[0].notes='Anotação antiga';oldStages[0].diagnostic=[{id:'group',name:'Assunto antigo',questions:[{id:'question',text:'Pergunta antiga?',answer:'Resposta antiga',assessment:'Avaliação antiga'}]}];
oldStages[0].tasks=[{id:'old-task',title:'Tarefa antiga',owner:'Minha entrega',date:'2026-12-20',done:true,notes:'Nota antiga',attachments:[{id:'attachment',name:'arquivo.pdf'}],questionId:'question',released:true,instructions:'Instrução antiga'}];
oldStages[2].tasks=[{id:'existing-task',title:'  DEFINIÇÃO DE VALORES ',owner:'Tarefa do dentista',date:'2026-12-10',done:true}];oldStages[3].kind='prelaunch';oldStages[3].cyclePrelaunchChecklistVersion=1;
const before=structuredClone(oldStages);
const state={model:structuredClone(oldStages),people:[{id:'person',name:'Pessoa',email:'p@example.test',stages:oldStages,payments:[{id:'payment',paid:true,amount:1000}],drive:{folder:'url',links:[]}}],salesMeetings:[{id:'sale',questions:[{id:'sales-q',text:'Pergunta de vendas?',answer:'Resposta de vendas'}]}]};
const other=structuredClone({payments:state.people[0].payments,drive:state.people[0].drive,sales:state.salesMeetings});
const context=vm.createContext({state,uid:randomUUID,stage,freshDiagnostic:()=>[{id:randomUUID(),name:'Diagnóstico',questions:[]}],taskExtras:()=>'',render(){},save(){},stages:()=>state.people[0].stages,current:()=>state.people[0].stages[0],localTask:id=>state.people[0].stages.flatMap(s=>s.tasks).find(t=>t.id===id),esc:String,view:'person'});
vm.runInContext(readFileSync('legacy/implementation.js','utf8'),context);
assert.equal(context.installImplementationPlans(),true);
const steps=vm.runInContext('implementationSteps',context);assert.equal(steps.length,8);assert.equal(new Set(steps.map(s=>s.phase)).size,4);assert.equal(steps.reduce((n,s)=>n+s.tasks.length,0),31);
for(const list of [state.model,state.people[0].stages]){
 for(const original of before){const item=list.find(s=>s.id===original.id);assert.ok(item);assert.equal(item.name,original.name);assert.equal(item.goal,original.goal);assert.equal(item.notes,original.notes);assert.deepEqual(item.diagnostic,original.diagnostic);
  for(const task of original.tasks){const actual=structuredClone(item.tasks.find(t=>t.id===task.id));delete actual.cycleImplementationKey;assert.deepEqual(actual,task)}
 }
 assert.equal(new Set(list.filter(s=>s.cycleImplementationStep).map(s=>s.cycleImplementationStep)).size,8);
 assert.equal(list.filter(s=>s.name==='Minha etapa própria').length,1);
 const all=list.flatMap(s=>s.tasks);assert.equal(all.filter(t=>t.cycleImplementationKey).length,31);assert.equal(all.filter(t=>t.id==='existing-task').length,1);
 const newTasks=all.filter(t=>t.cycleImplementationKey&&t.id!=='existing-task');assert.ok(newTasks.every(t=>t.done===false&&t.date===''&&t.released===false));
}
assert.deepEqual({payments:state.people[0].payments,drive:state.people[0].drive,sales:state.salesMeetings},other);
const snapshot=JSON.stringify(state);assert.equal(context.installImplementationPlans(),false);assert.equal(JSON.stringify(state),snapshot);
const first=state.people[0].stages.flatMap(s=>s.tasks).find(t=>t.cycleImplementationKey&&t.id!=='existing-task');first.title='Texto editado';first.done=true;const afterEdit=JSON.stringify(state);context.installImplementationPlans();assert.equal(JSON.stringify(state),afterEdit);
assert.equal(context.implementationPhaseFor(state.people[0].stages.find(s=>s.name==='Minha etapa própria')),'history');
assert.equal(context.implementationPhaseFor(state.people[0].stages[0]),'alignment');
// Copying the model must preserve catalog keys and guidance, but reset each completion and identifier.
vm.runInContext(readFileSync('legacy/shared-tasks.js','utf8').match(/function blankSharedTask\(t\)\{[^\n]+/)[0],context);
const copied=context.blankSharedTask(first);assert.notEqual(copied.id,first.id);assert.equal(copied.cycleImplementationKey,first.cycleImplementationKey);assert.equal(copied.instructions,first.instructions);assert.equal(copied.done,false);assert.equal(copied.released,false);
console.log('Mentoria: 4 fases, 8 etapas e 31 tarefas; respostas, avaliações, perguntas, tarefas concluídas, anexos, pagamentos, fases próprias e IDs antigos preservados; repetição e cópia verificadas.');
