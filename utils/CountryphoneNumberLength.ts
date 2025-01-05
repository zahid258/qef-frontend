// eslint-disable-next-line import/no-unused-modules
export const countryPhoneNumberLengths = (phoneNumber: string): any => {
  const countryCodeMapping: Record<string, string> = {
    '1': '10', // United States, Canada, and other NANP countries
    '20': '10', // Egypt
    '27': '9', // South Africa
    '30': '10', // Greece
    '31': '9', // Netherlands
    '32': '9', // Belgium
    '33': '9', // France
    '34': '9', // Spain
    '39': '10', // Italy
    '40': '10', // Romania
    '44': '10', // United Kingdom
    '45': '8',  // Denmark
    '46': '10', // Sweden
    '47': '8',  // Norway
    '48': '9', // Poland
    '49': '10', // Germany
    '51': '9',  // Peru
    '52': '10', // Mexico
    '54': '10', // Argentina
    '55': '11', // Brazil
    '58': '10', // Venezuela
    '60': '10', // Malaysia
    '61': '9', // Australia
    '62': '10', // Indonesia
    '63': '10', // Philippines
    '64': '9', // New Zealand
    '65': '8', // Singapore
    '66': '9', // Thailand
    '81': '10', // Japan
    '82': '10', // South Korea
    '84': '10', // Vietnam
    '86': '11', // China
    '90': '10', // Turkey
    '91': '10', // India
    '92': '10', // Pakistan
    '93': '9', // Afghanistan
    '94': '9', // Sri Lanka
    '95': '10', // Myanmar
    '98': '10', // Iran
    '212': '9', // Morocco
    '213': '9', // Algeria
    '216': '8', // Tunisia
    '218': '9', // Libya
    '220': '8', // Gambia
    '221': '9', // Senegal
    '222': '8', // Mauritania
    '223': '8', // Mali
    '224': '9', // Guinea
    '225': '8', // Ivory Coast
    '226': '8', // Burkina Faso
    '227': '8', // Niger
    '228': '8', // Togo
    '229': '8', // Benin
    '230': '8', // Mauritius
    '231': '8', // Liberia
    '232': '8', // Sierra Leone
    '233': '10', // Ghana
    '234': '10', // Nigeria
    '235': '8', // Chad
    '236': '8', // Central African Republic
    '237': '9', // Cameroon
    '238': '7', // Cape Verde
    '239': '7', // Sao Tome and Principe
    '240': '9', // Equatorial Guinea
    '241': '8', // Gabon
    '242': '9', // Congo
    '243': '9', // Congo (Democratic Republic)
    '244': '9', // Angola
    '245': '7', // Guinea-Bissau
    '248': '7', // Seychelles
    '249': '9', // Sudan
    '250': '9', // Rwanda
    '251': '9', // Ethiopia
    '252': '9', // Somalia
    '253': '8', // Djibouti
    '254': '10', // Kenya
    '255': '10', // Tanzania
    '256': '10', // Uganda
    '257': '8', // Burundi
    '258': '9', // Mozambique
    '260': '9', // Zambia
    '261': '9', // Madagascar
    '262': '9', // Reunion (France)
    '263': '9', // Zimbabwe
    '264': '9', // Namibia
    '265': '9', // Malawi
    '266': '8', // Lesotho
    '267': '7', // Botswana
    '268': '8', // Eswatini
    '269': '7', // Comoros
    '291': '7', // Eritrea
    '298': '6', // Faroe Islands
    '299': '6', // Greenland
    '350': '8', // Gibraltar
    '351': '9', // Portugal
    '352': '9', // Luxembourg
    '353': '9', // Ireland
    '354': '7', // Iceland
    '355': '9', // Albania
    '356': '8', // Malta
    '357': '8', // Cyprus
    '358': '10', // Finland
    '359': '9', // Bulgaria
    '370': '8', // Lithuania
    '371': '8', // Latvia
    '372': '7', // Estonia
    '373': '8', // Moldova
    '374': '8', // Armenia
    '375': '9', // Belarus
    '376': '6', // Andorra
    '377': '8', // Monaco
    '378': '8', // San Marino
    '379': '9', // Vatican City
    '380': '9', // Ukraine
    '381': '9', // Serbia
    '382': '9', // Montenegro
    '383': '9', // Kosovo
    '385': '9', // Croatia
    '386': '9', // Slovenia
    '387': '8', // Bosnia and Herzegovina
    '389': '8', // North Macedonia
    '420': '9', // Czech Republic
    '421': '9', // Slovakia
    '423': '7', // Liechtenstein
    '505': '8', // Nicaragua
    '850': '10', // North Korea
    '852': '8', // Hong Kong
    '853': '8', // Macau
    '855': '9', // Cambodia
    '856': '10', // Laos
    '880': '10', // Bangladesh
    '886': '9', // Taiwan
    '960': '7', // Maldives
    '961': '8', // Lebanon
    '962': '9', // Jordan
    '963': '9', // Syria
    '964': '10', // Iraq
    '965': '8', // Kuwait
    '966': '9', // Saudi Arabia
    '967': '9', // Yemen
    '968': '8', // Oman
    '970': '9', // Palestine
    '971': '9', // United Arab Emirates
    '973': '8', // Bahrain
    '975': '8', // Bhutan
    '976': '8', // Mongolia
    '977': '10', // Nepal
    '992': '9', // Tajikistan
    '993': '9', // Turkmenistan
    '994': '9', // Azerbaijan
    '995': '9', // Georgia
    '996': '9', // Kyrgyzstan
    '998': '9', // Uzbekistan
    '1869': '10', // Saint Kitts and Nevis (NANP: +1-869)
    '297': '7', // Aruba
    '43': '10', // Austria
    '501': '7', // Belize
    '591': '8', // Bolivia
    '246': '7', // British Indian Ocean Territory
    '673': '7', // Brunei
    '599': '7', // Curaçao
    '688': '6', // Tuvalu
    '678': '7', // Vanuatu
    '598': '8', // Uruguay
    '676': '5', // Tonga
    '670': '7', // Timor-Leste
    '41': '9', // Switzerland
    '597': '7', // Suriname
    '211': '9', // South Sudan
    '677': '7', // Solomon Islands
    '685': '7', // Samoa
    '7': '10', // Russia
    '595': '9', // Paraguay
    '675': '8', // Papua New Guinea
    '507': '8', // Panama
    '680': '7', // Palau
    '687': '6', // New Caledonia
    '674': '7', // Nauru
    '691': '7', // Micronesia
    '596': '9', // Martinique
    '692': '7', // Marshall Islands
    '686': '8', // Kiribati
    '503': '8', // El Salvador
    '679': '7', // Fiji
    '594': '9', // French Guiana
    '689': '6', // French Polynesia
    '590': '9', // Guadeloupe
    '502': '8', // Guatemala
    '592': '7', // Guyana
    '509': '8', // Haiti
    '504': '8', // Honduras
    '36': '9', // Hungary
    '53': '8', // Cuba
    '56': '9', // Chile
    '57': '10', // Colombia (mobile format often 10)
    '290': '5', // Saint Helena
    '500': '5', // Falkland Islands
    '506': '8', // Costa Rica
    '508': '6', // Saint Pierre and Miquelon
    '593': '9', // Ecuador
  };

  const countryCode = Object.keys(countryCodeMapping).find((code) =>
    phoneNumber.startsWith(code)
  );

  if (!countryCode) {
    return 'Invalid country code.';
  }

  const expectedLength = parseInt(countryCodeMapping[countryCode], 10);

  phoneNumber = phoneNumber.slice(countryCode.length);

  const actualLength = phoneNumber.length;

  if (actualLength !== expectedLength) {
    return `Phone number length mismatch for country code ${countryCode}. Expected ${expectedLength} digits but got ${actualLength}.`;
  }
};
