import {lookup} from './lookup.mjs'
import {writeFileSync} from 'node:fs'
const lines=['# Playcaller encyclopedia','','Historical examples and interview notes. Verify the caller for the game before applying a profile. Situations below are proposed film tests.','']
for(const league of ['NFL','NCAA D1'])for(const side of ['offense','defense']){
 lines.push('## '+league+' '+side,'')
 for(const p of lookup().filter(p=>p.league===league&&p.side===side).sort((a,b)=>a.name.localeCompare(b.name))){
  const f=p.filmReview
  lines.push('### '+p.name+' · '+p.team,'',p.period+' · '+p.role,'','**'+p.concept+'**','',p.evidence,'','**Film question · '+f.situation+'**','',f.hypothesis,'',f.filmCheck,'',p.sources.map((url,i)=>'['+(i+1)+' · '+new URL(url).hostname.replace(/^www\./,'')+']('+url+')').join(' · '),'')
 }
}
writeFileSync('ENCYCLOPEDIA.md',lines.join('\n'))
