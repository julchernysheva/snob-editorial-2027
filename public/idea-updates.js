(() => {
  'use strict';
  const updates=window.SNOB_PROJECT_UPDATES.records;
  const rubricHref=t=>formatHref(t.section,JSON.stringify(editorialFormatPath(t.path)));
  function ideaCard(p){
    const card=el('article','registry-card');card.id='idea-'+p.id;
    card.append(el('p','registry-meta',p.project),el('h4','',p.title));
    const detail=el('details');detail.append(el('summary','','Идея'),el('div','registry-full',p.fullText));card.append(detail);
    const source=el('a','','Источник');source.href=p.source.url;source.target='_blank';source.rel='noopener noreferrer';card.append(source);
    return card;
  }
  function appendIdeas(){
    document.querySelectorAll('.project-update').forEach(n=>n.remove());if(active<0)return;
    const section=names[active],key=selectedFormats[section],node=flatten(formatNodes(DATA[section])).find(n=>n.key===key);if(!node)return;
    const matching=updates.filter(p=>p.targets.some(t=>t.section===section&&JSON.stringify(editorialFormatPath(t.path))===JSON.stringify(node.path)));if(!matching.length)return;
    const host=sheet.querySelector('.concept-column');if(!host)return;const box=el('section','project-update');box.append(el('h3','','Идеи'));for(const p of matching)box.append(ideaCard(p));host.append(box);
  }
  const previousRender=render;render=function(){previousRender();appendIdeas()};
  const previousSearch=window.__snobEditorialSearch;
  window.__snobEditorialSearch=query=>[...(previousSearch?.(query)||[]),...updates.filter(p=>norm(p.project+' '+p.title+' '+p.abstract).includes(query)).map(p=>{const t=p.targets[0];return {type:'format',title:p.title,meta:p.project+' · '+t.path.at(-1),href:rubricHref(t),section:t.section,nodeKey:JSON.stringify(editorialFormatPath(t.path)),client:''}})];
  render();
})();
