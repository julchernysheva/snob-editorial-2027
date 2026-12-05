const ANNUAL_GRID = [
 {quarter:'I квартал',period:'январь — март',main:['Долго и счастливо','Наука красоты','Сверхновые','Семьи','Взгляд в послезавтра'],extra:['Русский интеллект','Учёные объясняют','Инженеры нового мира','Сделано в России'],issues:['118']},
 {quarter:'II квартал',period:'апрель — июнь',main:['Промышленность нового мира','По России с любовью','Сделано в России'],extra:['Город','Слово и дело','Библиотеки','Инженеры нового мира','Русский интеллект'],issues:['119']},
 {quarter:'III квартал',period:'июль — сентябрь',main:['Сверхновые','По России с любовью','Сделано в России'],extra:['Учёные объясняют','Слово и дело','Инженеры нового мира','Русский интеллект'],issues:['120']},
 {quarter:'IV квартал',period:'октябрь — декабрь',main:['Город','Немалые города','Династии','Сделано в России'],extra:['Сверхновые','Слово и дело','Коллекционеры','Инженеры нового мира','Русский интеллект'],issues:['121','122']}
];
const ANNUAL_ISSUES = {
 '118':{main:ANNUAL_GRID[0].main,extra:ANNUAL_GRID[0].extra.filter(label=>label!=='Русский интеллект')},
 '119':{main:ANNUAL_GRID[1].main,extra:ANNUAL_GRID[1].extra.filter(label=>label!=='Русский интеллект')},
 '120':{main:ANNUAL_GRID[2].main,extra:ANNUAL_GRID[2].extra.filter(label=>label!=='Русский интеллект')},
 '121':{main:['Город','Немалые города','Сделано в России'],extra:['Сверхновые','Слово и дело','Инженеры нового мира']},
 '122':{main:['Династии','Сделано в России'],extra:['Сверхновые','Слово и дело','Коллекционеры','Инженеры нового мира']}
};
const ANNUAL_CONTINUOUS = [
 ['Русский интеллект','раз в месяц'],['Инженеры нового мира','раз в месяц']
];
function annualRubricTarget(label){
 const aliases={'Промышленность нового мира':'Промышленность','Русский интеллект':'| RU | Интеллект'};
 const target=aliases[label]||label;
 for(const section of names){const node=flatten(formatNodes(DATA[section])).find(n=>n.label===target);if(node)return {section,node};}
 return null;
}
function annualRubric(label,className='annual-rubric'){
 const target=annualRubricTarget(label),item=el(target?'a':'span',className,label);
 if(target)item.href=formatHref(target.section,target.node.key);
 return item;
}
function annualRubricList(labels,className){
 const list=el('ul',className);
 for(const label of labels){const li=el('li');li.append(annualRubric(label));list.append(li);}
 return list;
}
function annualContinuousBand(){
 const band=el('section','annual-continuous');band.setAttribute('aria-label','На протяжении всего года');
 band.append(el('h2','','На протяжении всего года'));const list=el('ul');
 for(const [label,cadence] of ANNUAL_CONTINUOUS){const li=el('li');li.append(annualRubric(label));if(cadence)li.append(el('span','annual-cadence',cadence));list.append(li);}
 band.append(list);return band;
}
function annualIssueRubrics(issue){
 const value=ANNUAL_ISSUES[issue.id],box=el('section','journal-season-rubrics');
 box.append(annualRubricList(value.main,'annual-main'));
 if(value.extra.length)box.append(annualRubricList(value.extra,'annual-extra'));
 return box;
}
function renderAnnualGrid(){
 annualPanel.replaceChildren();
 const head=el('header','annual-header');head.append(el('p','category','СНОБ · 2027'),el('h1','','Годовая сетка'));annualPanel.append(head);
 const columns=el('div','annual-columns');
 for(const season of ANNUAL_GRID){
  const card=el('section','annual-quarter');card.setAttribute('aria-label',season.quarter);
  card.append(el('h2','',season.quarter),el('p','annual-period',season.period),annualRubricList(season.main,'annual-main'));
  card.append(el('h3','annual-extra-label','Дополняют сезон'),annualRubricList(season.extra,'annual-extra'));
  columns.append(card);
 }
 const made=el('section','annual-made-period');made.setAttribute('aria-label','Сделано в России: с марта');made.append(annualRubric('Сделано в России'),el('p','','С марта · март — декабрь'));annualPanel.append(columns,made,annualContinuousBand());
}
