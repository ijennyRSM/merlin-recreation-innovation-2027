import type {Activity,Day} from './data/activities';
import {activities} from './data/activities';
export type Preferences={date:string;checkOut:string;interests:string[];audiences:string[];groupType:'Solo'|'Couple'|'Family'|'Friends';pace:'relaxed'|'balanced'|'active';familyMode:'together'|'split'};
const minutes=(t:string)=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const localISO=(d:Date)=>{const n=new Date(d.getTime()-d.getTimezoneOffset()*60000);return n.toISOString().slice(0,10)};
export function datesInStay(start:string,end:string){const last=new Date(end+'T12:00:00');const current=new Date(start+'T12:00:00');const dates:string[]=[];while(current<=last){dates.push(localISO(current));current.setDate(current.getDate()+1)}return dates}
function canAttendTogether(a:Activity,selected:string[]){if(a.audience.includes('Family (all ages)'))return true;return selected.length>0&&selected.every(age=>a.audience.includes(age==='Kids'?'Kids':age==='Teens'?'Teens & adults':age==='Adults'?'Teens & adults':''))}
export function audienceMatch(a:Activity,selected:string[]){if(!selected.length)return false;if(a.audience.includes('Audience unconfirmed'))return false;if(a.audience.includes('Family (all ages)'))return true;if(a.audience.includes('Kids'))return selected.includes('Kids');if(a.audience.includes('Teens & adults'))return selected.includes('Teens')||selected.includes('Adults');if(a.audience.includes('Teens'))return selected.includes('Teens');return false}
export function participants(a:Activity){if(a.audience.includes('Kids'))return ['kids'];if(a.audience.includes('Teens & adults'))return ['teens','adults'];if(a.audience.includes('Teens'))return ['teens'];if(a.audience.includes('Audience unconfirmed'))return ['all'];const n=a.name.toLowerCase();if(/\(kids\)|\bkids\b/.test(n))return ['kids'];if(/teens\s*&\s*adults/.test(n))return ['teens','adults'];return ['all']}
export function overlaps(a:Activity,b:Activity,mode:'together'|'split'='together'){if(a.series&&a.series===b.series)return true;if(!(minutes(a.start)<minutes(b.end)&&minutes(a.end)>minutes(b.start)))return false;if(mode==='together')return true;return participants(a).some(x=>participants(b).includes(x)||x==='all')||participants(b).includes('all')}
export function hasStamp(a:Activity,day:Day){return !!a.stamp&&(!a.stampDays||a.stampDays.includes(day))}
export function recommend(p:Preferences,now=new Date()){
 const date=new Date(`${p.date}T12:00:00`);const day=date.toLocaleDateString('en-US',{weekday:'long'}) as Day;
 const today=p.date===localISO(now);const current=now.getHours()*60+now.getMinutes();
 const candidates=activities.filter(a=>a.days.includes(day)&&(!today||minutes(a.end)>current)&&audienceMatch(a,p.audiences)&&!(p.groupType!=='Solo'&&p.familyMode==='together'&&new Set(p.audiences).size>1&&!canAttendTogether(a,p.audiences)));
 const ranked=candidates.map(a=>({a,score:(a.interests.some(i=>p.interests.includes(i))?5:0)+(a.audience.includes('Family (all ages)')?2:0)+(hasStamp(a,day)?1:0)})).sort((x,y)=>y.score-x.score||minutes(x.a.start)-minutes(y.a.start));
 const desired=p.pace==='relaxed'?2:p.pace==='balanced'?4:6;const picked:Activity[]=[];
 for(const {a} of ranked){if(picked.length>=desired)break;if(a.series&&picked.some(x=>x.series===a.series))continue;if(!picked.some(x=>overlaps(a,x,p.familyMode)))picked.push(a)}
 picked.sort((a,b)=>minutes(a.start)-minutes(b.start));const alternatives=ranked.map(x=>x.a).filter(a=>!picked.some(x=>x.id===a.id)).slice(0,8);
 return{day,picked,alternatives};
}

