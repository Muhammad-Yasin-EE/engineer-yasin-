// Independent, deterministic practice feedback; not psychometric or official selection scoring.
export type PracticeKind = 'WAT' | 'SCT' | 'SRT' | 'TAT' | 'POINTER' | 'SD' | 'GD' | 'LECTURATE' | 'GTO' | 'GPE' | 'IO' | 'SNAKE_RACE' | 'INTERVIEW' | 'PIF'
export type Lang = 'en' | 'ur' | 'roman'
export type Prompt = { prompt: string; reference?: string }
export type Criterion = { key: string; label: string; score: number; max: number; guidance: string }
export type Report = { kind: PracticeKind; score: number; verdict: string; criteria: Criterion[]; pros: string[]; cons: string[]; feedback: string; attempted: number; total: number; limitations: string }
type Lex = [string,string,string]
const words = (s:string) => (s.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0670]/g,'').match(/[\p{L}\p{N}]+/gu)||[])
const norm = (s:string) => words(s).join(' ')
const has = (s:string, terms:string[]) => {const a=' '+norm(s)+' ';return terms.some(t=>a.includes(' '+norm(t)+' '))}
const lex = {
 action:['contact|inform|ask|call|arrange|check|report|move|help|listen|verify|discuss|plan|write|seek|prepare|organize|stop|explain|decide|use|make|review|support|learn|try|share|tell|ensure|take|save|protect|resolve|would|will','رابطہ|اطلاع|پوچھ|بلائیں|انتظام|مدد|جانچ|رپورٹ|روک|بات|پلان|منصوبہ|سمجھائیں|سیکھ|بتائیں|کریں|کروں|کرے گا|کرتا|دوں|دیں|رکھیں|کوشش|جائزہ','rabta|madad|ittila|bata|bataunga|karunga|karoonga|karun|karna|karega|karain|karen|krounga|krunga|krna|krega|karo|soch|pooch|puch|rok|intezam|check|samjha|seekh|sambhal|bachao'],
 reason:['because|since|therefore|so that|to avoid|to ensure|as a result|reason|if|otherwise|before|after|however|although|unless','کیونکہ|تاکہ|وجہ|اس لیے|اس لئے|اگر|ورنہ|پہلے|بعد|لیکن|تاہم|نتیجہ','kyunke|kyunki|kyon|kyu|kyun|isliye|is liye|taake|taakay|agar|warna|pehle|phir|baad|lekin|wajah|nateeja'],
 sequence:['first|then|next|after|before|finally|step|priority|once|initially|at last','پہلے|پھر|بعد|آخر|اگلا|مرحلہ|ترجیح|ابتدا','pehle|pahle|phir|fir|baad|akhir|aakhir|qadam|tarjeeh|sab se pehle'],
 safety:['safe|safety|risk|danger|emergency|ambulance|hospital|injury|injured|first aid|secure|avoid|police|authority|supervisor|stable|inspect','حفاظت|محفوظ|خطرہ|ایمرجنسی|ایمبولینس|ہسپتال|زخمی|پولیس|ابتدائی طبی امداد|انتظامیہ|نگران|معائنہ','hifazat|mehfooz|safe|safety|khatra|emergency|ambulance|hospital|zakhmi|police|doctor|first aid|nigran'],
 team:['team|group|together|coordinate|delegate|assign|support|listen|consult|respect|share|roles|partner|members|cooperate|help','ٹیم|گروپ|ساتھ|تعاون|ذمہ داری|مشورہ|سنیں|مدد|ساتھی|تقسیم|ارکان|احترام','team|group|saath|sath|taawun|zimmedari|zimadari|mashwara|sun|madad|saathi|taqseem|members|mil kar'],
 detail:['example|specific|resource|equipment|rope|plank|time|minutes|hours|distance|route|budget|evidence|result|teacher|manager|class|document','مثال|وسائل|رسی|تختہ|وقت|منٹ|گھنٹے|فاصلہ|راستہ|بجٹ|ثبوت|نتیجہ|استاد|کلاس|دستاویز','misal|misaal|wasail|rassi|takhta|waqt|minute|min|ghanta|fasla|rasta|budget|saboot|nateeja|ustad|class|document'],
 outcome:['result|outcome|completed|resolved|learned|review|follow up|confirm|improved|achieved|prevent|monitor','نتیجہ|مکمل|حل|سیکھا|جائزہ|تصدیق|بہتری|کامیاب|روک تھام','nateeja|natija|mukammal|hal|seekha|seekh|jaiza|tasdeeq|behtari|kamiyab|kamyab|follow up'],
 counter:['however|on the other hand|alternative|trade off|drawback|risk|limitation|challenge|both|although|disagree','لیکن|دوسری طرف|متبادل|نقصان|خطرہ|حد|چیلنج|دونوں|اختلاف','lekin|magar|dusri taraf|doosri taraf|mutabadil|nuqsan|khatra|challenge|dono|ikhtilaf'],
 person:['he|she|they|student|friend|person|worker|child|man|woman|family|team|people|volunteer|candidate','وہ|طالب علم|دوست|شخص|بچہ|آدمی|عورت|خاندان|ٹیم|لوگ|رضاکار|امیدوار','woh|wo|student|dost|shakhs|bacha|admi|aurat|khandan|team|log|candidate'],
 reflect:['learned|learn|improve|mistake|weakness|feedback|example|experience|practice|change|goal|strength|challenge','سیکھا|سیکھ|بہتر|غلطی|کمزوری|رائے|مثال|تجربہ|مشق|تبدیلی|مقصد|خوبی','seekha|seekh|behtar|ghalti|galti|kamzori|feedback|misal|misaal|tajurba|practice|tabdeeli|maqsad|khoobi']
} satisfies Record<string,Lex>
type Signal=keyof typeof lex
const found=(s:string,k:Signal)=>has(s,lex[k].flatMap(x=>x.split('|')))
const translations:Record<string,Lex>={
 constraints:['Resource or constraint mention','وسائل یا پابندی کا ذکر','Wasail ya pabandi ka zikr'],
 response:['Response supplied','جواب موجود ہے','Jawab diya gaya'],
 clarity:['Readable response','قابل فہم جواب','Samajh aane wala jawab'],
 detail:['Specific detail','واضح تفصیل','Wazeh tafseel'],
 action:['Practical action','عملی قدم','Amali qadam'],
 reason:['Reason or justification','وجہ اور دلیل','Wajah aur daleel'],
 sequence:['Sequence and priorities','ترتیب اور ترجیحات','Tarteeb aur tarjeehat'],
 safety:['Safety and risk','حفاظت اور خطرات','Hifazat aur khatray'],
 team:['Coordination and teamwork','تعاون اور ٹیم ورک','Taawun aur teamwork'],
 outcome:['Outcome or follow-up','نتیجہ یا اگلا قدم','Nateeja ya agla qadam'],
 counter:['Alternative viewpoint','متبادل نقطہ نظر','Mutabadil nuqta-e-nazar'],
 person:['Character and situation','کردار اور صورتحال','Kirdar aur surat-e-haal'],
 reflect:['Reflection and improvement','غور اور بہتری','Ghor aur behtari'],
 relevance:['Prompt connection','سوال سے تعلق','Sawal se talluq'],
 coverage:['Response coverage','جوابات کی تکمیل','Jawabat ki takmeel']
}
const idx=(l:Lang)=>l==='ur'?1:l==='roman'?2:0
const tr=(key:string,l:Lang)=>translations[key]?.[idx(l)]||key
const tips:Record<string,Lex>={
 constraints:['Refer to at least one actual resource or restriction in this scenario. Mentioning it does not prove the plan is correct.','اس صورتحال کے کسی اصل وسیلے یا پابندی کا ذکر کریں۔ ذکر کرنا درست منصوبے کی ضمانت نہیں۔','Is scenario ke kisi asal waseelay ya pabandi ka zikr karein. Zikr plan ki durusti ki guarantee nahi.'],
 response:['Write your own answer.','اپنا جواب لکھیں۔','Apna jawab likhein.'],
 clarity:['Use a complete, clear response in your own words.','اپنے الفاظ میں واضح اور مکمل جواب دیں۔','Apne alfaaz mein wazeh aur mukammal jawab dein.'],
 detail:['Add a concrete fact, example, resource or relevant constraint.','کوئی ٹھوس مثال، وسیلہ یا متعلقہ پابندی شامل کریں۔','Koi thos misaal, waseela ya relevant pabandi shamil karein.'],
 action:['Describe a specific action you would take.','اپنا مخصوص عملی قدم بیان کریں۔','Apna specific amali qadam batayein.'],
 reason:['Explain why your approach makes sense.','اپنے طریقے کی وجہ بیان کریں۔','Apne tareeqe ki wajah batayein.'],
 sequence:['Explain what happens first, next and afterward.','بتائیں پہلے، پھر اور بعد میں کیا ہوگا۔','Batayein pehle, phir aur baad mein kya hoga.'],
 safety:['Where relevant, identify risks and seek appropriate help.','جہاں ضروری ہو خطرات اور مناسب مدد بیان کریں۔','Jahan zaroori ho khatray aur munasib madad batayein.'],
 team:['Describe roles, communication or coordination.','کردار، رابطہ یا تعاون بیان کریں۔','Roles, rabta ya taawun batayein.'],
 outcome:['Describe the outcome, follow-up or how you would check progress.','نتیجہ، اگلا قدم یا پیش رفت کی جانچ بیان کریں۔','Nateeja, agla qadam ya progress ki jaanch batayein.'],
 counter:['Consider a different view or limitation before concluding.','نتیجہ سے پہلے مختلف رائے یا حد پر غور کریں۔','Nateeje se pehle doosri raaye ya limitation dekhein.'],
 person:['Identify a character and their situation.','کردار اور اس کی صورتحال واضح کریں۔','Kirdar aur uski surat-e-haal wazeh karein.'],
 reflect:['Give a real example and explain what you learned or would change.','حقیقی مثال اور سیکھنے یا تبدیلی کی وضاحت کریں۔','Haqeeqi misaal aur seekhne ya tabdeeli ki wazahat karein.'],
 relevance:['Check the response against the actual prompt; cross-language meaning needs manual review.','جواب کو اصل سوال سے ملائیں؛ مختلف زبانوں میں معنی کی دستی جانچ ضروری ہے۔','Jawab ko asal sawal se milayein; mukhtalif zabanon ke maani ki manual jaanch zaroori hai.'],
 coverage:['Complete more of the assigned items.','مزید سوالات مکمل کریں۔','Mazeed sawalat mukammal karein.']
}
const rubric:Record<PracticeKind,Signal[]>={
 WAT:[],SCT:[],SRT:['action','reason','sequence','outcome'],TAT:['person','action','sequence','outcome'],POINTER:['person','action','sequence','outcome'],SD:['detail','reflect','reason','outcome'],GD:['reason','detail','counter','outcome'],LECTURATE:['reason','detail','counter','outcome'],GTO:['sequence','team','detail','safety'],GPE:['sequence','safety','detail','team'],IO:['sequence','safety','reason','detail'],SNAKE_RACE:['team','safety','action','sequence'],INTERVIEW:['detail','reason','reflect','outcome'],PIF:['detail','reflect','reason','sequence']
}
const disclaimer:Lex=['Estimated practice feedback on written response features only. Meaning, facts and suitability are not verified; this is not a psychological profile or ISSB selection decision.','یہ صرف تحریری جواب کی خصوصیات پر مشقی رائے ہے۔ معنی، حقائق یا موزونیت کی حتمی جانچ نہیں؛ یہ نفسیاتی تشخیص یا آئی ایس ایس بی کا فیصلہ نہیں۔','Yeh sirf likhe jawab ki features par practice feedback hai. Maani, facts aur suitability verify nahi hoti; yeh psychological assessment ya ISSB ka faisla nahi.']
const stop = new Set('the a an and or of to in is are was were it you your what would do he she they my i their for on with this that how can should will from when where why which at as be has have had hai ho ka ki ke ko se mein main aur par kya ap aap ek ye yeh wo woh us kaise kar کے کی کا کو سے میں اور ہے ہیں کہ آپ کیا وہ یہ ایک'.split(' '))
function matching(prompt:string,answer:string){const pw=words(prompt).filter(w=>w.length>=3&&!stop.has(w));const aw=new Set(words(answer));return pw.filter(w=>aw.has(w)).length}
const constraintGroups=[
 ['plank|planks|board|boards|تختہ|تختے|takhta|takhtay'],['rope|ropes|رسی|رسیاں|rassi'],['red|red zone|سرخ|لال|surkh|laal|lal'],['white|سفید|safed'],['blue|نیلا|neela'],['gap|ditch|crossing|خندق|فاصلہ|fasla|khai'],['minutes|minute|time|وقت|منٹ|waqt|min'],['route|path|road|راستہ|rasta|raasta'],['bag|box|equipment|بیگ|سامان|saman|samaan'],['hospital|ambulance|ہسپتال|ایمبولینس|hospital|ambulance'],['team|members|group|ٹیم|ارکان|گروپ|team|group|saathi']
].map(a=>a[0].split('|'))
function constraintEvidence(prompt:string,answer:string){const applicable=constraintGroups.filter(g=>has(prompt,g));if(!applicable.length)return null;return applicable.some(g=>has(answer,g))}
function criterion(key:string,score:number,l:Lang,max=2):Criterion{return {key,label:tr(key,l),score:Math.max(0,Math.min(max,score)),max,guidance:tips[key]?.[idx(l)]||''}}
export function evaluateResponse(kind:PracticeKind,prompt:Prompt,answer:string,lang:Lang='en'):Report{
 const text=answer.trim().slice(0,12000);const ws=words(text);const unique=new Set(ws).size;const n=ws.length
 const copy=norm(prompt.prompt)===norm(text)&&n>0
 const repetition=n>=6&&unique/n<.38
 const valid=n>0&&!copy&&!repetition
 const simple=kind==='WAT'||kind==='SCT'
 const minimum=kind==='WAT'?1:kind==='SCT'?2:kind==='SRT'?5:12
 const criteria=[criterion('response',valid?2:0,lang),criterion('clarity',valid?(n>=minimum?2:1):0,lang)]
 if(simple){if(kind==='SCT')criteria.push(criterion('detail',valid?(n>=4?2:1):0,lang))}
 else {for(const k of rubric[kind]){let s=0;if(valid){s=found(text,k)?(n>=minimum?2:1):0;if(k==='detail'&&/\d/.test(text)&&n>=minimum)s=2}criteria.push(criterion(k,s,lang))}
 // Only add a prompt connection signal when lexical overlap exists. No cross-language penalty.
 if(['GTO','GPE','IO','SNAKE_RACE'].includes(kind)){const evidence=constraintEvidence(prompt.prompt,text);if(evidence!==null)criteria.push(criterion('constraints',valid&&evidence?2:0,lang))}
 if(kind==='SRT' && prompt.reference){for(const k of ['safety','team','detail'] as Signal[]){if(found(prompt.reference,k)&&!criteria.some(c=>c.key===k))criteria.push(criterion(k,valid&&found(text,k)?2:0,lang))}}
 }
 const score=Math.round(10*criteria.reduce((a,c)=>a+c.score,0)/criteria.reduce((a,c)=>a+c.max,0)*10)/10
 const pros=criteria.filter(c=>c.score===c.max).map(c=>c.label)
 const cons=criteria.filter(c=>c.score<c.max).map(c=>c.guidance)
 const feedback=(cons.length?cons.slice(0,3).join(' '):(['Observable writing criteria are complete. Review meaning and accuracy against the prompt.','تحریری معیار مکمل ہیں۔ سوال کے مطابق معنی اور درستگی خود جانچیں۔','Likhnay ke criteria mukammal hain. Sawal ke mutabiq maani aur durusti khud check karein.'] as Lex)[idx(lang)])+' '+disclaimer[idx(lang)]
 return {kind,score,verdict:lang==='ur'?'مشقی رائے':lang==='roman'?'Practice feedback':'Practice feedback',criteria,pros,cons,feedback,attempted:valid?1:0,total:1,limitations:(simple?(['This score checks completion and basic length only, not association meaning or sentence relevance. ','یہ نمبر صرف تکمیل اور بنیادی طوالت دکھاتے ہیں، معنی یا مناسبت نہیں۔ ','Yeh score sirf takmeel aur basic length dikhata hai, maani ya relevance nahi. '] as Lex)[idx(lang)]:'')+disclaimer[idx(lang)]}
}
export function evaluateBatch(kind:PracticeKind,prompts:Prompt[],answers:string[],lang:Lang='en'){
 const reports=prompts.map((p,i)=>evaluateResponse(kind,p,answers[i]||'',lang))
 const attempted=reports.reduce((a,r)=>a+r.attempted,0),total=reports.length
 const keys=Array.from(new Set(reports.flatMap(r=>r.criteria.map(c=>c.key))))
 const criteria=keys.map(k=>{const cs=reports.flatMap(r=>r.criteria.filter(c=>c.key===k));return criterion(k,Math.round(10*cs.reduce((a,c)=>a+c.score,0)/Math.max(1,cs.length))/10,lang)})
 const score=total?Math.round(reports.reduce((a,r)=>a+r.score,0)/total*10)/10:0
 const report:Report={kind,score,verdict:'Practice feedback',criteria,pros:criteria.filter(c=>c.score===2).map(c=>c.label),cons:criteria.filter(c=>c.score<2).map(c=>c.guidance),feedback:disclaimer[idx(lang)],attempted,total,limitations:reports[0]?.limitations||disclaimer[idx(lang)]}
 return {report,reports}
}
export function detectLanguage(s:string):Lang{return /[\u0600-\u06ff]/.test(s)?'ur':has(s,['main','mein','mujhe','mujhy','karunga','krunga','karoonga','ap','aap','hai','hain','karega','pehle','phir','mera','meri','hum','ham','madad','karna','kyunke','agar','lekin','taake','karun','ga','gi','krna','krna','q','kya'])?'roman':'en'}
