import { Shield } from 'lucide-react'

export const categoryData: Record<string, any> = {
  'armed-forces': {
    title: 'Pakistan Armed Forces Initial Preparation',
    description: 'Independent online computerized screening preparation for Pakistan Army, Pak Navy, and Pakistan Air Force.',
    icon: <Shield className="w-8 h-8 text-emerald-600" />,
    color: 'emerald',
    headerImageUrl: '/images/hero-armed-forces.jpg',
    subgroups: [
      {
        name: 'Pakistan Army Courses',
        iconUrl: '/images/army-circle-logo.jpg',
        exams: [
          { id: 'pma-long-course', name: 'PMA Long Course', cardBgUrl: '/images/card-pma.jpg' },
          { id: 'tcc', name: 'Technical Cadet (TCC)', cardBgUrl: '/images/cards-v2/card-tcc.webp' },
          { id: 'lcc', name: 'Lady Cadet Course (LCC)', cardBgUrl: '/images/cards-v2/card-lcc.webp' },
          { id: 'afns', name: 'AFNS Nursing', cardBgUrl: '/images/cards-v2/card-afns.webp' },
          { id: 'soldier', name: 'Pak Army Soldier', cardBgUrl: '/images/cards-v2/card-soldier.webp' },
          { id: 'dssc', name: 'Direct Short Service (DSSC)', cardBgUrl: '/images/cards-v2/card-dssc.webp' },
          { id: 'amc', name: 'Army Medical College (AMC)', cardBgUrl: '/images/cards-v2/card-army-amc.webp' },
        ]
      },
      {
        name: 'Pakistan Air Force (PAF) Courses',
        iconUrl: '/images/paf-logo.jpg',
        exams: [
          { id: 'gd-pilot', name: 'GD Pilot', cardBgUrl: '/images/card-gd-pilot.jpg' },
          { id: 'aeronautical-engineering', name: 'CAE Aeronautical Engineering', cardBgUrl: '/images/cards-v2/card-aeronautical.webp' },
          { id: 'air-defence', name: 'Air Defence Branch', cardBgUrl: '/images/cards-v2/card-air-defence.webp' },
          { id: 'admin', name: 'Admin & Special Duties', cardBgUrl: '/images/cards-v2/card-paf-admin.webp' },
          { id: 'airmen', name: 'PAF Airmen Initial', cardBgUrl: '/images/cards-v2/card-paf-airmen.webp' },
          { id: 'accounts', name: 'PAF Accounts Branch', cardBgUrl: '/images/cards-v2/card-paf-accounts.webp' },
          { id: 'logistics', name: 'PAF Logistics Branch', cardBgUrl: '/images/cards-v2/card-paf-logistics.webp' },
          { id: 'it', name: 'PAF IT Branch', cardBgUrl: '/images/card-paf-it.jpg' },
        ]
      },
      {
        name: 'Pakistan Navy Courses',
        iconUrl: '/images/navy-logo.jpg',
        exams: [
          { id: 'pn-cadet', name: 'PN Cadet Permanent Commission', cardBgUrl: '/images/cards-v2/card-pn-cadet.webp' },
          { id: 'ssc', name: 'Short Service Commission (SSC)', cardBgUrl: '/images/cards-v2/card-ssc-navy.webp' },
          { id: 'marines', name: 'Pak Marines Commando', cardBgUrl: '/images/cards-v2/card-marines.webp' },
          { id: 'sailor', name: 'Pak Navy Sailor Matric', cardBgUrl: '/images/cards-v2/card-sailor.webp' },
          { id: 'navy-pnec', name: 'PNEC Engineering Cadet', cardBgUrl: '/images/cards-v2/card-navy-pnec.webp' },
          { id: 'civilian', name: 'Navy Civilian Cadre', cardBgUrl: '/images/cards-v2/card-civilian.webp' },
        ]
      }
    ]
  },
  'army': {
    title: 'Pakistan Army Preparation Hub',
    description: 'Complete computerized test batteries for PMA Long Course, TCC, LCC, AFNS, Soldier & AMC entries.',
    icon: <Shield className="w-8 h-8 text-emerald-600" />,
    color: 'emerald',
    headerImageUrl: '/images/exam-army-bg.jpg',
    subgroups: [
      {
        name: 'All Pakistan Army Entry Courses',
        iconUrl: '/images/army-circle-logo.jpg',
        exams: [
          { id: 'pma-long-course', name: 'PMA Long Course', cardBgUrl: '/images/card-pma.jpg' },
          { id: 'tcc', name: 'Technical Cadet Course (TCC)', cardBgUrl: '/images/cards-v2/card-tcc.webp' },
          { id: 'lcc', name: 'Lady Cadet Course (LCC)', cardBgUrl: '/images/cards-v2/card-lcc.webp' },
          { id: 'afns', name: 'AFNS Nursing Service', cardBgUrl: '/images/cards-v2/card-afns.webp' },
          { id: 'soldier', name: 'Pak Army Soldier Entry', cardBgUrl: '/images/cards-v2/card-soldier.webp' },
          { id: 'dssc', name: 'Direct Short Service (DSSC)', cardBgUrl: '/images/cards-v2/card-dssc.webp' },
          { id: 'amc', name: 'Army Medical College (AMC)', cardBgUrl: '/images/cards-v2/card-army-amc.webp' },
        ]
      }
    ]
  },
  'navy': {
    title: 'Pakistan Navy Preparation Hub',
    description: 'Online computerized initial screening tests for PN Cadet, SSC, Marines, and Sailor selections.',
    icon: <Shield className="w-8 h-8 text-indigo-600" />,
    color: 'emerald',
    headerImageUrl: '/images/exam-navy-bg.jpg',
    subgroups: [
      {
        name: 'All Pakistan Navy Entry Courses',
        iconUrl: '/images/navy-logo.jpg',
        exams: [
          { id: 'pn-cadet', name: 'PN Cadet Permanent Commission', cardBgUrl: '/images/cards-v2/card-pn-cadet.webp' },
          { id: 'ssc', name: 'Short Service Commission (SSC)', cardBgUrl: '/images/cards-v2/card-ssc-navy.webp' },
          { id: 'marines', name: 'Pak Marines Commando', cardBgUrl: '/images/cards-v2/card-marines.webp' },
          { id: 'sailor', name: 'Pak Navy Sailor Matric', cardBgUrl: '/images/cards-v2/card-sailor.webp' },
          { id: 'navy-pnec', name: 'PNEC Engineering Cadet', cardBgUrl: '/images/cards-v2/card-navy-pnec.webp' },
          { id: 'civilian', name: 'Navy Civilian Cadre', cardBgUrl: '/images/cards-v2/card-civilian.webp' },
        ]
      }
    ]
  },
  'paf': {
    title: 'Pakistan Air Force (PAF) Preparation Hub',
    description: 'Independent intelligence and academic practice tests for GD Pilot, CAE Engineering, Air Defence, and Airmen.',
    icon: <Shield className="w-8 h-8 text-sky-600" />,
    color: 'emerald',
    headerImageUrl: '/images/exam-paf-bg.jpg',
    subgroups: [
      {
        name: 'All PAF Commission & Airmen Courses',
        iconUrl: '/images/paf-logo.jpg',
        exams: [
          { id: 'gd-pilot', name: 'PAF GD Pilot', cardBgUrl: '/images/card-gd-pilot.jpg' },
          { id: 'aeronautical-engineering', name: 'CAE Aeronautical Engineering', cardBgUrl: '/images/cards-v2/card-aeronautical.webp' },
          { id: 'air-defence', name: 'PAF Air Defence', cardBgUrl: '/images/cards-v2/card-air-defence.webp' },
          { id: 'admin', name: 'Admin & Special Duties', cardBgUrl: '/images/cards-v2/card-paf-admin.webp' },
          { id: 'airmen', name: 'PAF Airmen Initial', cardBgUrl: '/images/cards-v2/card-paf-airmen.webp' },
          { id: 'accounts', name: 'PAF Accounts Branch', cardBgUrl: '/images/cards-v2/card-paf-accounts.webp' },
          { id: 'logistics', name: 'PAF Logistics Branch', cardBgUrl: '/images/cards-v2/card-paf-logistics.webp' },
          { id: 'it', name: 'PAF IT Branch', cardBgUrl: '/images/card-paf-it.jpg' },
        ]
      }
    ]
  }
}
