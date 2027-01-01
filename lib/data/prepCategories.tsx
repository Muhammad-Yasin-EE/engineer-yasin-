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
          { id: 'tcc', name: 'Technical Cadet (TCC)', cardBgUrl: '/images/card-tcc.jpg' },
          { id: 'lcc', name: 'Lady Cadet Course (LCC)', cardBgUrl: '/images/card-lcc.jpg' },
          { id: 'afns', name: 'AFNS Nursing', cardBgUrl: '/images/card-afns.jpg' },
          { id: 'soldier', name: 'Pak Army Soldier', cardBgUrl: '/images/card-soldier.jpg' },
          { id: 'dssc', name: 'Direct Short Service (DSSC)', cardBgUrl: '/images/card-dssc.jpg' },
          { id: 'amc', name: 'Army Medical College (AMC)', cardBgUrl: '/images/card-army-amc.jpg' },
        ]
      },
      {
        name: 'Pakistan Air Force (PAF) Courses',
        iconUrl: '/images/paf-logo.jpg',
        exams: [
          { id: 'gd-pilot', name: 'GD Pilot', cardBgUrl: '/images/card-gd-pilot.jpg' },
          { id: 'aeronautical-engineering', name: 'CAE Aeronautical Engineering', cardBgUrl: '/images/card-aeronautical.jpg' },
          { id: 'air-defence', name: 'Air Defence Branch', cardBgUrl: '/images/card-air-defence.jpg' },
          { id: 'admin', name: 'Admin & Special Duties', cardBgUrl: '/images/card-paf-admin.jpg' },
          { id: 'airmen', name: 'PAF Airmen Initial', cardBgUrl: '/images/card-paf-airmen.jpg' },
          { id: 'accounts', name: 'PAF Accounts Branch', cardBgUrl: '/images/card-paf-accounts.jpg' },
          { id: 'logistics', name: 'PAF Logistics Branch', cardBgUrl: '/images/card-paf-logistics.jpg' },
          { id: 'it', name: 'PAF IT Branch', cardBgUrl: '/images/card-paf-it.jpg' },
        ]
      },
      {
        name: 'Pakistan Navy Courses',
        iconUrl: '/images/navy-logo.jpg',
        exams: [
          { id: 'pn-cadet', name: 'PN Cadet Permanent Commission', cardBgUrl: '/images/card-pn-cadet.jpg' },
          { id: 'ssc', name: 'Short Service Commission (SSC)', cardBgUrl: '/images/card-ssc-navy.jpg' },
          { id: 'marines', name: 'Pak Marines Commando', cardBgUrl: '/images/card-marines.jpg' },
          { id: 'sailor', name: 'Pak Navy Sailor Matric', cardBgUrl: '/images/card-sailor.jpg' },
          { id: 'navy-pnec', name: 'PNEC Engineering Cadet', cardBgUrl: '/images/card-navy-pnec.jpg' },
          { id: 'civilian', name: 'Navy Civilian Cadre', cardBgUrl: '/images/card-civilian.jpg' },
        ]
      }
    ]
  },
  'army': {
    title: 'Pakistan Army Official Test Hub',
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
          { id: 'tcc', name: 'Technical Cadet Course (TCC)', cardBgUrl: '/images/card-tcc.jpg' },
          { id: 'lcc', name: 'Lady Cadet Course (LCC)', cardBgUrl: '/images/card-lcc.jpg' },
          { id: 'afns', name: 'AFNS Nursing Service', cardBgUrl: '/images/card-afns.jpg' },
          { id: 'soldier', name: 'Pak Army Soldier Entry', cardBgUrl: '/images/card-soldier.jpg' },
          { id: 'dssc', name: 'Direct Short Service (DSSC)', cardBgUrl: '/images/card-dssc.jpg' },
          { id: 'amc', name: 'Army Medical College (AMC)', cardBgUrl: '/images/card-army-amc.jpg' },
        ]
      }
    ]
  },
  'navy': {
    title: 'Pakistan Navy Official Test Hub',
    description: 'Online computerized initial screening tests for PN Cadet, SSC, Marines, and Sailor selections.',
    icon: <Shield className="w-8 h-8 text-indigo-600" />,
    color: 'emerald',
    headerImageUrl: '/images/exam-navy-bg.jpg',
    subgroups: [
      {
        name: 'All Pakistan Navy Entry Courses',
        iconUrl: '/images/navy-logo.jpg',
        exams: [
          { id: 'pn-cadet', name: 'PN Cadet Permanent Commission', cardBgUrl: '/images/card-pn-cadet.jpg' },
          { id: 'ssc', name: 'Short Service Commission (SSC)', cardBgUrl: '/images/card-ssc-navy.jpg' },
          { id: 'marines', name: 'Pak Marines Commando', cardBgUrl: '/images/card-marines.jpg' },
          { id: 'sailor', name: 'Pak Navy Sailor Matric', cardBgUrl: '/images/card-sailor.jpg' },
          { id: 'navy-pnec', name: 'PNEC Engineering Cadet', cardBgUrl: '/images/card-navy-pnec.jpg' },
          { id: 'civilian', name: 'Navy Civilian Cadre', cardBgUrl: '/images/card-civilian.jpg' },
        ]
      }
    ]
  },
  'paf': {
    title: 'Pakistan Air Force (PAF) Official Test Hub',
    description: 'Official intelligence and academic initial mock tests for GD Pilot, CAE Engineering, Air Defence, and Airmen.',
    icon: <Shield className="w-8 h-8 text-sky-600" />,
    color: 'emerald',
    headerImageUrl: '/images/exam-paf-bg.jpg',
    subgroups: [
      {
        name: 'All PAF Commission & Airmen Courses',
        iconUrl: '/images/paf-logo.jpg',
        exams: [
          { id: 'gd-pilot', name: 'PAF GD Pilot', cardBgUrl: '/images/card-gd-pilot.jpg' },
          { id: 'aeronautical-engineering', name: 'CAE Aeronautical Engineering', cardBgUrl: '/images/card-aeronautical.jpg' },
          { id: 'air-defence', name: 'PAF Air Defence', cardBgUrl: '/images/card-air-defence.jpg' },
          { id: 'admin', name: 'Admin & Special Duties', cardBgUrl: '/images/card-paf-admin.jpg' },
          { id: 'airmen', name: 'PAF Airmen Initial', cardBgUrl: '/images/card-paf-airmen.jpg' },
          { id: 'accounts', name: 'PAF Accounts Branch', cardBgUrl: '/images/card-paf-accounts.jpg' },
          { id: 'logistics', name: 'PAF Logistics Branch', cardBgUrl: '/images/card-paf-logistics.jpg' },
          { id: 'it', name: 'PAF IT Branch', cardBgUrl: '/images/card-paf-it.jpg' },
        ]
      }
    ]
  }
}
