import profiles from './profiles.json' with {type:'json'}
export function lookup(query=''){
 const words=query.toLowerCase().trim().split(/\s+/)
 return profiles.filter(p=>{
  const text=[p.name,p.league,p.team,p.side,p.concept,p.situation,p.evidence].join(' ').toLowerCase()
  return words.every(word=>text.includes(word))
 }).map(({name,team,league,side,period,role,concept,evidence,sources,situation,hypothesis,filmCheck})=>({
  name,team,league,side,period,role,concept,evidence,sources,currentAssignmentVerified:false,
  filmReview:{status:'pending',situation,hypothesis,filmCheck}
 }))
}
if(import.meta.main) console.log(JSON.stringify(lookup(process.argv.slice(2).join(' ')),null,2))
