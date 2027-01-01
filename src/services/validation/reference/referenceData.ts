export const LISTING_STATUSES: Readonly<Record<string, string>> = {
  L: 'Listed',
  U: 'Unlisted',
}

export const STATE_CODES: Readonly<Record<string, string>> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Daman and Diu',
  DL: 'Delhi',
  DN: 'Dadra and Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
}

export const COMPANY_CLASSIFICATIONS: Readonly<Record<string, string>> = {
  OPC: 'One Person Company',
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
}

export const REFERENCE_SOURCES = {
  mcaCinLookup:
    'https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html',
  mcaLlpinLookup:
    'https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html',
  mcaMasterData:
    'https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html',
  indiaSubdivisionCodes: 'https://www.iso.org/obp/ui/#iso:code:3166:IN',
  nicClassification:
    'https://www.mospi.gov.in/classification-standards/national-industrial-classification',
} as const
