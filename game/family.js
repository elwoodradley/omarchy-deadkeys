// Local profiles only. Rank ties equally, including a shared first place.
const ranks=[
 [0,'Key Scout'],[10,'Firefly Catcher'],[20,'Word Ranger'],
 [30,'Library Guardian'],[45,'Zombie Tamer'],[60,'Keyboard Wizard'],
 [80,'Midnight Legend']
]
function rankFor(speed){return ranks.findLast(([min])=>speed>=min)[1]}
function recordSprint(p,score){
 const best=p.passageBest
 p.firstSpeed??=best?.speed??score.speed
 p.topAccuracy=Math.max(p.topAccuracy??0,best?.accuracy??0,score.accuracy)
 const record=!best||score.speed>best.speed||(score.speed===best.speed&&score.accuracy>best.accuracy)
 if(record)p.passageBest=score
 return record
}
const contests=[
 ['Fastest','WPM',p=>p.passageBest?.speed],
 ['Accuracy','%',p=>p.topAccuracy??p.passageBest?.accuracy],
 ['Most improved','WPM gained',p=>p.passageBest?Math.max(0,p.passageBest.speed-(p.firstSpeed??p.passageBest.speed)):null],
 ['Survival','saves',p=>p.best||null],
 ['Library','books',p=>p.rescues?Math.min(collection.length,Math.floor(p.rescues/10)):null]
]
function standings(players,metric){
 const rows=players.map(([name,p])=>({name,value:metric(p),score:p.passageBest}))
 rows.sort((a,b)=>(b.value??-1)-(a.value??-1))
 let place=0
 rows.forEach((row,i)=>{
  if(!i||row.value!==rows[i-1].value)place=i+1
  row.place=row.value==null?'—':place
 })
 return rows
}
function showFamily(){
 const [,unit,metric]=contests[$('contest').selectedIndex]
 const players=Array.from($('player').options,o=>[o.value,o.value===$('player').value?profile:saved.get(o.value,{})])
 $('places').replaceChildren()
 for(const row of standings(players,metric)){
  const tr=$('places').insertRow()
  if(row.place===1)tr.className='leader'
  for(const text of [row.place,row.name,row.score?rankFor(row.score.speed):'Unranked',row.value==null?'—':row.value+' '+unit])
   tr.insertCell().textContent=text
 }
 $('rules').textContent=[
  'Your fastest 60-second story test.',
  'Your highest accuracy in a completed story test.',
  'Your best speed minus your first recorded speed. Returning players start from their previous best.',
  'Your most saves in one round.',
  'One book per ten library saves, up to twelve.'
 ][$('contest').selectedIndex]
}
function setupFamily(){
 for(const [label] of contests)$('contest').add(new Option(label))
 $('contest').onchange=showFamily
 $('family').onclick=()=>{showFamily();$('hall').showModal()}
 $('ranks').textContent=ranks.map(([speed,title])=>speed+'+ WPM · '+title).join('\n')
 $('download').onclick=()=>{
  const link=document.createElement('a')
  link.href=scorecard($('player').value,latestScore).toDataURL('image/png')
  link.download='dead-keys-'+$('player').value+'.png'
  link.click()
 }
}
let latestScore
function scorecard(name,score){
 const card=document.createElement('canvas')
 card.width=1152
 card.height=768
 const c=card.getContext('2d')
 const art=document.createElement('canvas')
 art.width=384
 art.height=144
 art.getContext('2d').putImageData(bg,0,0)
 c.imageSmoothingEnabled=false
 c.fillStyle='#100e24'
 c.fillRect(0,0,1152,768)
 c.drawImage(art,0,336,1152,432)
 c.fillStyle='#211c40'
 c.fillRect(85,48,982,443)
 c.strokeStyle='#ffce76'
 c.lineWidth=4
 c.strokeRect(85,48,982,443)
 c.textAlign='center'
 function label(text,y,size,color){
  c.font='bold '+size+'px monospace'
  c.fillStyle=color
  c.fillText(text,576,y,955)
 }
 label('DEAD KEYS  /  OMARCHY TYPING CLUB',111,32,'#ffce76')
 label(name.toUpperCase()+'  ·  '+rankFor(score.speed).toUpperCase(),193,49,'#fff4d4')
 label(score.speed+' WPM',333,132,'#aaff91')
 label(score.accuracy+'% accuracy',404,48,'#fff4d4')
 label('FIREFLY SPRINT  /  60 SECONDS',461,26,'#ffce76')
 label(new Date().toLocaleDateString(),735,29,'#fff4d4')
 return card
}
