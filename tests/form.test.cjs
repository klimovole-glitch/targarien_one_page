// Test the actual submit handler with isolated DOM and network doubles.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const src = fs.readFileSync(require('node:path').join(__dirname,'../script.js'),'utf8');
const handler = src.slice(src.indexOf("const form = $('#form');"),src.indexOf("/* =========================================",src.indexOf("const form = $('#form');")));
function setup(values, endpoint='', response=200) {
 const callbacks={}; const statusText={textContent:''};
 const classList={toggle(){},add(){},remove(){}};
 const fields=Object.fromEntries(['name','email','message'].map(k=>[k,{value:values[k]||'',attr:{},closest:()=>({classList}),setAttribute(k,v){this.attr[k]=v},focus(){this.focused=true}}]));
 const button={disabled:false}; const form={elements:fields,dataset:{endpoint},addEventListener(k,v){callbacks[k]=v},querySelector:()=>button,setAttribute(){},removeAttribute(){},reset(){Object.values(fields).forEach(f=>f.value='')}};
 const status={querySelector:()=>statusText};const toast={classList,querySelector:()=>({}),addEventListener(){}};
 let called=0;
 vm.runInNewContext(handler,{$:id=>({'#form':form,'#status':status,'#toast':toast}[id]),fetch:async()=>{called++;return {ok:response===200,status:response}},FormData:class{},AbortController,setTimeout:()=>0,clearTimeout,window:{setTimeout:()=>0}});
 return {fields,statusText,button,submit:()=>callbacks.submit({preventDefault(){}}),calls:()=>called};
}
const valid={name:'Тест',email:'test@example.com',message:'Сообщение'};
test('empty fields rejected and first field focused',async()=>{const t=setup({});await t.submit();assert.equal(t.fields.name.attr['aria-invalid'],'true');assert.equal(t.fields.name.focused,true);assert.equal(t.calls(),0)});
test('bad email rejected',async()=>{const t=setup({...valid,email:'broken'});await t.submit();assert.equal(t.fields.email.attr['aria-invalid'],'true');assert.equal(t.calls(),0)});
test('missing endpoint never claims success',async()=>{const t=setup(valid);await t.submit();assert.match(t.statusText.textContent,/не подключил/);assert.equal(t.calls(),0)});
test('HTTP success clears form',async()=>{const t=setup(valid,'https://formspree.io/f/sample');await t.submit();assert.match(t.statusText.textContent,/успешно/);assert.equal(t.fields.message.value,'');assert.equal(t.button.disabled,false);assert.equal(t.calls(),1)});
test('HTTP error retains fields',async()=>{const t=setup(valid,'https://formspree.io/f/sample',500);await t.submit();assert.match(t.statusText.textContent,/Не удалось/);assert.equal(t.fields.message.value,valid.message);assert.equal(t.button.disabled,false)});
test('invalid endpoint blocked',async()=>{const t=setup(valid,'https://example.com/f/test');await t.submit();assert.equal(t.calls(),0)});
