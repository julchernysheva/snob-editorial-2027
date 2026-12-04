const RUBRIC_MENU_STATE = new Map();
function saveRubricMenuState(){
 const current=document.querySelector('.format-tree[data-section]');
 if(current){const state=RUBRIC_MENU_STATE.get(current.dataset.section);if(state)state.scroll=current.scrollTop;}
}
function renderRubricMenu(section,nodes,chosen){
 let state=RUBRIC_MENU_STATE.get(section);
 if(!state){state={open:new Set(),scroll:0,mobileOpen:false,chosen:null};RUBRIC_MENU_STATE.set(section,state);}
 if(state.chosen!==chosen.key){
  for(let i=1;i<=chosen.path.length;i++)state.open.add(JSON.stringify(chosen.path.slice(0,i)));
  state.chosen=chosen.key;
 }
 const nav=el('nav','format-tree rubric-menu');nav.dataset.section=section;nav.dataset.mobileOpen=String(state.mobileOpen);nav.setAttribute('aria-label','Рубрики: '+section);
 const toggle=el('button','rubric-mobile-toggle','Рубрики');toggle.type='button';toggle.setAttribute('aria-expanded',String(state.mobileOpen));toggle.setAttribute('aria-controls','rubric-menu-list');
 toggle.append(el('span','rubric-mobile-current',chosen.label));toggle.addEventListener('click',()=>{state.mobileOpen=!state.mobileOpen;nav.dataset.mobileOpen=String(state.mobileOpen);toggle.setAttribute('aria-expanded',String(state.mobileOpen));});nav.append(toggle);
 const label=el('p','rubric-menu-heading','Рубрики');nav.append(label);
 let serial=0;
 function branch(items,depth=0){
  const list=el('ul',depth?'rubric-children':'rubric-list');
  for(const node of items){
   const item=el('li','rubric-item'),row=el('div','rubric-row'),link=el('a','rubric-link',node.label);link.href=formatHref(section,node.key);link.dataset.key=node.key;
   if(node.key===chosen.key)link.setAttribute('aria-current','page');
   link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();const mobile=matchMedia('(max-width:900px)').matches;state.mobileOpen=false;selectedFormats[section]=node.key;setRoute(link.getAttribute('href'));render();requestAnimationFrame(()=>{if(mobile){const title=document.querySelector('.chosen-title');if(title){title.tabIndex=-1;title.focus({preventScroll:true});title.scrollIntoView({block:'start'});}}else{const selected=document.querySelector('.rubric-link[aria-current="page"]');selected?.focus({preventScroll:true});}});});
   row.append(link);item.append(row);
   if(node.children.length){
    const childList=branch(node.children,depth+1),id='rubric-branch-'+(++serial),disclosure=el('button','rubric-disclosure');childList.id=id;childList.hidden=!state.open.has(node.key);disclosure.type='button';disclosure.setAttribute('aria-controls',id);disclosure.setAttribute('aria-expanded',String(!childList.hidden));disclosure.setAttribute('aria-label','Вложенные рубрики: '+node.label);disclosure.innerHTML='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m5 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
    disclosure.addEventListener('click',()=>{const open=childList.hidden;childList.hidden=!open;disclosure.setAttribute('aria-expanded',String(open));if(open)state.open.add(node.key);else state.open.delete(node.key);});row.prepend(disclosure);item.append(childList);
   }else row.classList.add('rubric-leaf');
   list.append(item);
  }
  return list;
 }
 const list=branch(nodes);list.id='rubric-menu-list';nav.append(list);
 nav.addEventListener('keydown',event=>{if(event.key==='Escape'&&state.mobileOpen){state.mobileOpen=false;nav.dataset.mobileOpen='false';toggle.setAttribute('aria-expanded','false');toggle.focus();}});
 nav.addEventListener('scroll',()=>{state.scroll=nav.scrollTop;},{passive:true});requestAnimationFrame(()=>{nav.scrollTop=state.scroll;});return nav;
}
