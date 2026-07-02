export interface InsuranceProvider {
  name: string
  logo: string
}

export const insuranceProviders: InsuranceProvider[] = [
  { name: 'United Healthcare',      logo: '/insurance/United Healthcare.png' },
  { name: 'Aetna',                  logo: '/insurance/aetna-aetna.png' },
  { name: 'Aetna International',    logo: '/insurance/aetna international.png' },
  { name: 'Cigna',                  logo: '/insurance/cigna.png' },
  { name: 'Humana',                 logo: '/insurance/humana.png' },
  { name: 'Medicare Advantage',     logo: '/insurance/medicare advantage.png' },
  { name: 'Medicare Supplement',    logo: '/insurance/medicare supplement.png' },
  { name: 'Medicare Queen',         logo: '/insurance/medicare queen.png' },
  { name: 'Emblem Health GHI',      logo: '/insurance/emblem health ghi health.png' },
  { name: 'Emblem Health Senior',   logo: '/insurance/emblem health senior.png' },
  { name: 'Empire NYSHIP',          logo: '/insurance/empire nyship.png' },
  { name: 'NY Empire BCBS',         logo: '/insurance/ny empire bcbs.png' },
  { name: 'Oxford Health',          logo: '/insurance/oxford health insurance.png' },
  { name: 'Global Excel',           logo: '/insurance/global excel.png' },
  { name: 'Kaiser Permanente',      logo: '/insurance/kaiser permanente.png' },
  { name: 'Meritain Health',        logo: '/insurance/meritain health.png' },
  { name: 'American Transit',       logo: '/insurance/american transit.png' },
  { name: 'NY PIP',                 logo: '/insurance/ny pip.png' },
  { name: 'NYCE PPO Plan',          logo: '/insurance/nyce ppo plan.png' },
  { name: 'Progressive No-Fault',   logo: '/insurance/progressive no fault.png' },
]
