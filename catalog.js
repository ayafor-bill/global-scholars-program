const us='United States', europe='Europe', ug='Undergraduate', master='Master’s'
export const regions=[us,europe,'Asia']
export const levels=[ug,'Transfer',master,'Research']
const citizen='US citizen', resident='US permanent resident'
const otherAid='Other federal aid–eligible status', temporary='Temporary nonimmigrant', international='International student'
export const citizenship=[citizen,resident,otherAid,temporary,international,'Other status']
export const programs = [
  {
    id:'oxford', school:'University of Oxford', region:'Europe', place:'Oxford, UK',
    levels:[master],waiver:'Conditional waivers include eligible low-income country residents. Check ordinary residence, need and course requirements.',
    waiverURL:'https://www.ox.ac.uk/admissions/graduate/application-guide/declaration-and-payment/application-fee-waivers',
    title:'MSc in Water Science, Policy and Management', field:'Environment',
    funding:'Scholarship consideration', kind:'Master’s',
    details:'Apply by the January deadline and receive a course offer for Oxford scholarship consideration.',
    deadline:'2027-01-26T12:00:00+00:00', zone:'GMT', checked:'2026-12-28',
    url:'https://www.ox.ac.uk/admissions/graduate/courses/msc-water-science-policy-and-management',
    rule:'Check the first-class or strong upper second-class degree standard, international equivalents and English requirements.',
    steps:['Compare your degree with Oxford’s entry requirements','Register three referees','Check English evidence and the course document list','Review your funding plan and application before the January deadline']
  },
  {
    id:'harvard', school:'Harvard Kennedy School', region:'United States', place:'Cambridge, MA',
    levels:[master],tuition:true, prerequisite:{key:'hks',label:'Applied for HKS master’s admission by Dec 1, 2026, noon EST?',note:'Admission closed Dec 1, 2026 at noon EST. January deadline is for aid only.'},
    title:'Equity Fellowship', field:'Public policy',
    funding:'Full tuition scholarship', kind:'Fellowship',
    details:'The January date is for financial aid only. The separate HKS master’s admission deadline was December 1, 2026, noon EST.',
    deadline:'2027-01-15T12:00:00-05:00', zone:'EST', checked:'2026-12-28',
    url:'https://www.hks.harvard.edu/centers/cpl/fellowships/equity-fellowship',
    rule:'You must have applied for HKS master’s admission by the earlier deadline. Confirm the fellowship criteria on the official page.',
    steps:['Verify your on-time HKS admission application','Choose one equity focus area','Draft your own responses to both fellowship prompts','Review the Equity Fellowship selection on the HKS financial aid form']
  },
  {
    id:'stanford', school:'Stanford University', region:'United States', place:'Stanford, CA',
    levels:[master],waiver:'Limited GSE hardship waivers. Final master’s request round ends Jan 5, 2027 at noon PST.',
    waiverEnd:'2027-01-05T12:00:00-08:00',waiverURL:'https://gradadmissions.stanford.edu/apply/application-fee/school-based-waivers',
    title:'Learning Design and Technology', field:'Education',
    funding:'Limited Dean’s Fellowships', kind:'Master’s',
    details:'Stanford Graduate School of Education describes its master’s programs as largely self-funded. Plan for a possible funding gap.',
    deadline:'2027-01-07T23:59:00-08:00', zone:'PST', checked:'2026-12-28',
    url:'https://ed.stanford.edu/admissions/faq',
    requirements:'https://ed.stanford.edu/admissions/application-reqs/programs',
    rule:'Review graduate admission and LDT requirements. The GSE FAQ lists no minimum GPA. This does not ensure admission.',
    steps:['Read the LDT statement of purpose prompt','Draft your own statement and check transcript instructions','Review the recommendation requirements','Check financing options and verify that all materials are ready']
  },
  {
    id:'hollings',school:'NOAA',region:us,place:us,field:'Environment',kind:'Undergraduate',levels:[ug],
    title:'Ernest F. Hollings Undergraduate Scholarship',funding:'Undergraduate scholarship',
    deadline:'2027-01-31T23:59:00-05:00',zone:'EST',statusAllowed:[citizen],
    url:'https://www.noaa.gov/office-education/hollings-scholarship/prospective',
    rule:'US citizens only. Check enrollment year, full-time status, eligible majors and the 3.0 GPA minimum.',
    details:'Check the enrollment rules before preparing your application.',
    steps:['Verify citizenship and enrollment criteria','Check your major against NOAA’s list','Check GPA and gather academic records','Review application materials against NOAA instructions']
  },
  {
    id:'nist',school:'NIST',region:us,place:us,field:'Science',kind:'Research',levels:[ug,'Research'],
    title:'Summer Undergraduate Research Fellowship',funding:'Research fellowship',
    deadline:'2027-01-26T23:59:00-05:00',zone:'EST',statusAllowed:[citizen,resident],
    url:'https://www.nist.gov/surf',requirements:'https://www.nist.gov/surf/surf-faqs',
    prerequisite:{key:'college',label:'Enrolled as an undergraduate at a US college or university?',note:'US undergraduate enrollment required.'},
    rule:'US citizens or permanent residents enrolled as undergraduates at US colleges or universities.',
    details:'The deadline covers the student application and supporting documents. Check recommendation timing separately.',
    steps:['Verify undergraduate enrollment','Check proof of citizenship or permanent residency','Identify research interests','Check document and recommendation timelines']
  },
  {
    id:'epog',school:'EPOG consortium',region:europe,place:'Europe · Paris time',field:'Economics',kind:master,levels:[master],
    title:'EPOG · Erasmus Mundus Joint Master',funding:'Tuition and monthly allowance',tuition:true,
    deadline:'2027-01-27T13:00:00+01:00',zone:'CET',
    url:'https://www.epog.eu/admission-and-scholarships/admission/',requirements:'https://www.epog.eu/admission-and-scholarships/scholarships/',
    rule:'Bachelor’s degree or equivalent (180 ECTS). Check the academic requirements for your major and minor.',
    details:'Two-year route. An Erasmus Mundus scholarship covers tuition and a monthly allowance; admission alone does not guarantee a scholarship.',
    steps:['Choose a major and minor','Check degree and credit equivalence','Verify the language evidence needed','Review scholarship conditions and the two-year form']
  },
  {
    id:'si',school:'Swedish Institute',region:europe,place:'Sweden',field:'Multiple fields',kind:master,levels:[master],
    title:'SI Scholarship for Global Professionals',funding:'Full tuition and living allowance',tuition:true,
    deadline:'2027-02-24T14:59:00+01:00',zone:'CET',opens:'2027-02-08',
    url:'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/',
    requirements:'https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates/',
    timing:'https://www.universityadmissions.se/en/key-dates-and-deadlines/',
    prerequisite:{key:'sweden',label:'Applied for an eligible Swedish master’s by the end of Jan 15, 2027 CET?',get note(){return 'Master’s application '+(Date.now()>=Date.parse('2027-01-16T00:00:00+01:00')?'closed':'due')+' at midnight CET at the end of Jan 15, 2027.'}},
    rule:'Check the eligible citizenship list, residence exclusions, tuition liability and work and leadership requirements.',
    details:'Scholarship window: February 8–24. The award does not cover the university application fee.',
    steps:['Verify the earlier master’s application','Check the country and residence rules','Collect work and leadership evidence using SI templates','Review the scholarship application in English']
  },
  {
    id:'dream',school:'TheDream.US',region:us,place:us,field:'Multiple fields',kind:'Undergraduate',levels:[ug],
    title:'National Scholarship',funding:'Need-based scholarship',needRequired:true,
    statusExcluded:[citizen,resident,otherAid,temporary,international],
    deadline:'2027-02-28T23:59:00-08:00',zone:'PST',
    url:'https://www.thedream.us/scholarships/national-scholarship/faqs/',requirements:'https://www.thedream.us/scholarships/national-scholarship/',
    rule:'For first-generation immigrant Dreamers with significant unmet need. Federal aid–eligible citizenship or immigration categories, international students and temporary nonimmigrants are excluded.',
    details:'Applicants must have entered the US before age 16 and before November 1, 2021, and lived there continuously since arrival. Check the official status, academic, tuition and partner college requirements.',
    steps:['Read the 2027–28 eligibility criteria','Identify an eligible partner college','Review its tuition rules and application','Check financial documentation against the scholarship guide']
  },
  {
    id:'oist',school:'OIST',region:'Asia',place:'Okinawa, Japan',field:'Science',kind:'Research',levels:['Research',ug,master],
    title:'Fall 2027 Research Internship',funding:'Internship allowance',
    deadline:'2027-04-15T23:59:00+09:00',zone:'JST',
    url:'https://www.oist.jp/admissions/research-internship/apply-research-internship',requirements:'https://www.oist.jp/admissions/research-internship/program-description',
    waiver:'No application fee waiver for personal financial circumstances.',noWaiver:true,
    rule:'Check your degree stage and the research unit’s requirements.',
    details:'The application fee is JPY 5,000 and nonrefundable. Review the internship allowance and expected expenses.',
    steps:['Review research units','Confirm degree-stage eligibility','Compare costs and internship support','Check your materials against the fall application guide']
  },
  {
    id:'ilspsd',school:'ILSPSD consortium',region:europe,place:'Multiple European universities',field:'Law',kind:master,levels:[master],
    title:'International Law of Security, Peace and Sustainable Development',funding:'Erasmus Mundus scholarship',
    deadline:'2027-01-04T23:59:00+01:00',zone:'CET',
    url:'https://master-international-law-erasmusmundus.eu/application-selection-timetable/',requirements:'https://master-international-law-erasmusmundus.eu/entry-requirements/',
    prerequisite:{key:'degree',label:'Undergraduate studies complete by the scholarship application?',note:'Completed undergraduate studies required for scholarship applicants.'},
    rule:'Check the 180 ECTS or equivalent requirement, track prerequisites and English proficiency rules.',
    details:'This is the scholarship deadline. The later self-funded intake has separate terms.',
    steps:['Verify degree completion','Check equivalent credits','Compare track restrictions','Verify language evidence and scholarship documents']
  },
  {
    id:'cooke',school:'Jack Kent Cooke Foundation',region:us,place:us,field:'Multiple fields',kind:'Transfer',levels:['Transfer',ug],
    title:'2027 Undergraduate Transfer Scholarship',funding:'Transfer scholarship',closed:true,needRequired:true,
    deadline:'2026-12-09T23:59:00-05:00',zone:'EST',
    url:'https://www.jkcf.org/our-scholarships/undergraduate-transfer-scholarship/how-to-apply/',requirements:'https://www.jkcf.org/our-scholarships/undergraduate-transfer-scholarship/faqs/',
    rule:'Closed for fall 2027 transfers. US citizenship was not required.',
    details:'This round closed December 9, 2026. No future deadline is listed here.',steps:[]
  }
].map(p=>({checked:'2026-12-28',...p}))
export const expired=p=>!!p.closed||Date.now()>=Date.parse(p.deadline)
export const date=p=>new Date(p.deadline.slice(0,10)).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
export const search_programs=({region,query=''}={})=>programs.filter(p=>
  (!region||region===p.region)&&[p.title,p.field,p.school,p.funding,p.kind,p.place,p.region,...p.levels].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
export const waiverOpen=p=>p.waiver&&!p.noWaiver&&(!p.waiverEnd||Date.now()<Date.parse(p.waiverEnd))
export function waiverText(p){
  return (p.waiverEnd&&Date.now()>=Date.parse(p.waiverEnd)?'Request period closed. ':'')+(p.waiver||'Application fee waiver: unknown.')
}
export function match(p,profile) {
  const reasons=[], gaps=[], blocks=[]
  let points=0
  for(const [key,values,weight] of [['field',[p.field],3],['region',[p.region],2],['level',p.levels,4]]){
    if(!profile[key]||['Any','Anywhere'].includes(profile[key]))continue
    if(values.includes(profile[key])){points+=weight;reasons.push(`Matches ${key}: ${values.find(v=>v===profile[key])}.`)}
    else if(key==='level')blocks.push(`Study level mismatch: listed for ${values.join(' / ')}.`)
    else reasons.push(`Different ${key}: ${values.join(' / ')}.`)
  }
  if(p.prerequisite){
    const answer=profile[p.prerequisite.key]
    if(answer==='No')blocks.push('Prerequisite unmet: '+p.prerequisite.note)
    else if(answer!=='Yes')gaps.push('Prerequisite unknown: '+p.prerequisite.note)
    else reasons.push('You marked the prerequisite met.')
  }
  if(p.statusExcluded){
    if(p.statusExcluded.includes(profile.status))blocks.push('Reported status is excluded by this scholarship.')
    else gaps.push('Status eligibility unknown. Check the Dreamer and federal aid rules.')
  }else if(p.statusAllowed){
    if(!citizenship.includes(profile.status))gaps.push('Citizenship or residency unknown.')
    else if(!p.statusAllowed.includes(profile.status))blocks.push('Reported status does not meet this citizenship or residency rule.')
    else reasons.push('Reported status matches the US status rule.')
  }else if(profile.status&&profile.status!=='Skip')gaps.push('Citizenship and residency fit unknown.')
  if(p.needRequired&&profile.need==='No')blocks.push('Unmet financial need is required.')
  if(p.needRequired&&!['Yes','No'].includes(profile.need))gaps.push('Financial need unknown.')
  if(profile.need==='Yes'&&!blocks.length){
    if(p.tuition||p.needRequired){points+=2;reasons.push(p.tuition?'Tuition coverage may help.':'Targets unmet need; qualification unknown.')}
    else gaps.push('How much of your costs this covers is unknown.')
  }
  if(profile.waiver==='Yes'){
    if(waiverOpen(p)){points+=2;reasons.push('Waiver route available; check eligibility.')}
    else gaps.push(waiverText(p))
  }
  if(expired(p))blocks.unshift('Closed — deadline passed.')
  return {score:expired(p)?-100:blocks.length?-50:points,blocked:!!blocks.length,blocks,gaps,reason:[...blocks,...reasons,...gaps,p.rule].join(' ')}
}
