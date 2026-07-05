export interface InsuranceProvider {
  id: string
  name: string
  logo: string
}

export const INSURANCE_PROVIDERS: InsuranceProvider[] = [
  { id: 'united-healthcare',         name: 'United Healthcare',         logo: '/insurance/United%20Healthcare.jpeg' },
  { id: 'a-unitedhealthcare-company', name: 'A UnitedHealthCare Company', logo: '/insurance/A%20UnitedHealthCare%20Company.jpeg' },
  { id: 'aetna',                name: 'Aetna',                logo: '/insurance/aetna-aetna.png' },
  { id: 'aetna-international',  name: 'Aetna International',  logo: '/insurance/aetna%20international.png' },
  { id: 'cigna',                name: 'Cigna',                logo: '/insurance/cigna.png' },
  { id: 'humana',               name: 'Humana',               logo: '/insurance/humana.png' },
  { id: 'medicare-advantage',   name: 'Medicare Advantage',   logo: '/insurance/medicare%20advantage.png' },
  { id: 'medicare-supplement',  name: 'Medicare Supplement',  logo: '/insurance/medicare%20supplement.png' },
  { id: 'medicare',             name: 'Medicare',             logo: '/insurance/medicare%20queen.png' },
  { id: 'emblem-ghi',          name: 'Emblem Health GHI',    logo: '/insurance/emblem%20health%20ghi%20health.png' },
  { id: 'emblem-senior',       name: 'Emblem Health Senior',  logo: '/insurance/emblem%20health%20senior.png' },
  { id: 'empire-nyship',       name: 'Empire NYSHIP',         logo: '/insurance/empire%20nyship.png' },
  { id: 'ny-empire-bcbs',      name: 'NY Empire BCBS',        logo: '/insurance/ny%20empire%20bcbs.png' },
  { id: 'oxford-health',       name: 'Oxford Health',         logo: '/insurance/oxford%20health%20insurance.png' },
  { id: 'global-excel',        name: 'Global Excel',          logo: '/insurance/global%20excel.png' },
  { id: 'kaiser-permanente',   name: 'Kaiser Permanente',     logo: '/insurance/kaiser%20permanente.png' },
  { id: 'meritain-health',     name: 'Meritain Health',       logo: '/insurance/meritain%20health.png' },
  { id: 'american-transit',    name: 'American Transit',      logo: '/insurance/american%20transit.png' },
  { id: 'ny-pip',              name: 'NY PIP',                logo: '/insurance/ny%20pip.png' },
  { id: 'nyce-ppo',            name: 'NYCE PPO Plan',         logo: '/insurance/nyce%20ppo%20plan.png' },
  { id: 'progressive',         name: 'Progressive No-Fault',  logo: '/insurance/progressive%20no%20fault.png' },
]
