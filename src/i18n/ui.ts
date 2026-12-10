import type { Locale } from './routes';
import { DATASET_UPDATED, PRICE_MONTH } from '../lib/engine/appliances';
import { longDate } from '../lib/kit';
const en = {
  updatedOn: 'Checked on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Compiled by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Questions buyers ask', relatedCalculators: 'Next steps', sourcesTitle: 'Official lists and tables behind this page', writtenBy: 'Compiled by',
  asOf: 'Model lists and prices of', lastUpdated: 'sources last read on', footerValidated: `Data: ENERGY STAR certified product lists of the U.S. Environmental Protection Agency (updated ${longDate(DATASET_UPDATED)}) and the residential electricity price of each state from the U.S. Energy Information Administration (${PRICE_MONTH})`,
  footerBrowser: 'The tools run in your browser · no name, phone or e-mail asked · nothing sold, no store links',
  footerDisclaimer: 'Independent site published by Radif Partners: not affiliated with ENERGY STAR, the EPA, the Department of Energy, the EIA or any appliance maker or retailer. ENERGY STAR is a registered mark of the EPA, named here only as the source of the data. Measurements and kWh are shown as published on the lists; this site does not replace the maker’s installation sheet, so check it before you buy.',
  footerPopular: 'Running costs',
  notFound: 'This address leads nowhere. The tool on the home page counts the certified refrigerators that fit your opening and what they cost to run in your state.',
  readMore: 'Read the full answer',
  estimate: 'Counts and costs come from the ENERGY STAR lists and the EIA state prices named on each page. A model’s sheet, not this page, gives its exact installation sizes.',
};
export function t(_lang: Locale) { return en; }
