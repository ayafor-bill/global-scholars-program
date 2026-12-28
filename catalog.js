export const programs = [
  {
    id:'oxford', school:'University of Oxford', region:'Europe', place:'Oxford, UK',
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
    title:'Learning Design and Technology', field:'Education',
    funding:'Limited Dean’s Fellowships', kind:'Master’s',
    details:'Stanford Graduate School of Education describes its master’s programs as largely self-funded. Plan for a possible funding gap.',
    deadline:'2027-01-07T23:59:00-08:00', zone:'PST', checked:'2026-12-28',
    url:'https://ed.stanford.edu/admissions/faq',
    requirements:'https://ed.stanford.edu/admissions/application-reqs/programs',
    rule:'Review graduate admission and LDT requirements. The GSE FAQ lists no minimum GPA. This does not ensure admission.',
    steps:['Read the LDT statement of purpose prompt','Draft your own statement and check transcript instructions','Review the recommendation requirements','Check financing options and verify that all materials are ready']
  }
]
export const expired=p=>Date.now()>=Date.parse(p.deadline)
export const date=p=>new Date(p.deadline.slice(0,10)).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
export const search_programs=({region,query=''}={})=>programs.filter(p=>
  (!region||region===p.region)&&[p.title,p.field,p.school,p.funding,p.kind,p.place,p.region].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
export function match(p,profile) {
  const blocked=p.id==='harvard'&&profile.hks==='No'
  const field=profile.field===p.field
  const near=profile.region===p.region
  const reason=[field?'Matches your interest in '+p.field+'.':'',near?'Matches your preferred region.':'',
    blocked?'The earlier HKS admissions requirement is unmet.':p.rule].join(' ').trim()
  return {reason,score:expired(p)?-10:blocked?-5:Number(field)*2+Number(near),blocked}
}
