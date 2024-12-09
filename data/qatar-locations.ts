export interface QatarLocation {
  id: string;
  place: string;
  city: string;
  fullName: string;
}

export const qatarLocations: QatarLocation[] = [
  // Doha
  { id: 'doha-1', place: 'West Bay', city: 'Doha', fullName: 'West Bay, Doha' },
  { id: 'doha-2', place: 'The Pearl', city: 'Doha', fullName: 'The Pearl, Doha' },
  { id: 'doha-3', place: 'Lusail', city: 'Doha', fullName: 'Lusail, Doha' },
  { id: 'doha-4', place: 'Msheireb', city: 'Doha', fullName: 'Msheireb, Doha' },
  { id: 'doha-5', place: 'Al Sadd', city: 'Doha', fullName: 'Al Sadd, Doha' },
  { id: 'doha-6', place: 'Old Airport', city: 'Doha', fullName: 'Old Airport, Doha' },
  { id: 'doha-7', place: 'Corniche', city: 'Doha', fullName: 'Corniche, Doha' },
  { id: 'doha-8', place: 'Katara Cultural Village', city: 'Doha', fullName: 'Katara Cultural Village, Doha' },
  { id: 'doha-9', place: 'Al Waab', city: 'Doha', fullName: 'Al Waab, Doha' },
  { id: 'doha-10', place: 'Bin Mahmoud', city: 'Doha', fullName: 'Bin Mahmoud, Doha' },
  { id: 'doha-11', place: 'Najma', city: 'Doha', fullName: 'Najma, Doha' },
  { id: 'doha-12', place: 'Umm Ghuwailina', city: 'Doha', fullName: 'Umm Ghuwailina, Doha' },
  { id: 'doha-13', place: 'Al Hilal', city: 'Doha', fullName: 'Al Hilal, Doha' },
  { id: 'doha-14', place: 'Nuaija', city: 'Doha', fullName: 'Nuaija, Doha' },
  { id: 'doha-15', place: 'Al Mansoura', city: 'Doha', fullName: 'Al Mansoura, Doha' },
  { id: 'doha-16', place: 'Bin Omran', city: 'Doha', fullName: 'Bin Omran, Doha' },
  { id: 'doha-17', place: 'Al Muntazah', city: 'Doha', fullName: 'Al Muntazah, Doha' },
  { id: 'doha-18', place: 'Al Mirqab', city: 'Doha', fullName: 'Al Mirqab, Doha' },
  { id: 'doha-19', place: 'Fereej Bin Mahmoud', city: 'Doha', fullName: 'Fereej Bin Mahmoud, Doha' },
  { id: 'doha-20', place: 'Al Duhail', city: 'Doha', fullName: 'Al Duhail, Doha' },
  
  // Al Rayyan
  { id: 'rayyan-1', place: 'Education City', city: 'Al Rayyan', fullName: 'Education City, Al Rayyan' },
  { id: 'rayyan-2', place: 'Aspire Zone', city: 'Al Rayyan', fullName: 'Aspire Zone, Al Rayyan' },
  { id: 'rayyan-3', place: 'Muaither', city: 'Al Rayyan', fullName: 'Muaither, Al Rayyan' },
  { id: 'rayyan-4', place: 'Al Gharafa', city: 'Al Rayyan', fullName: 'Al Gharafa, Al Rayyan' },
  { id: 'rayyan-5', place: 'Al Luqta', city: 'Al Rayyan', fullName: 'Al Luqta, Al Rayyan' },
  { id: 'rayyan-6', place: 'Al Wajba', city: 'Al Rayyan', fullName: 'Al Wajba, Al Rayyan' },
  { id: 'rayyan-7', place: 'Lebday', city: 'Al Rayyan', fullName: 'Lebday, Al Rayyan' },
  { id: 'rayyan-8', place: 'Al Shagub', city: 'Al Rayyan', fullName: 'Al Shagub, Al Rayyan' },
  { id: 'rayyan-9', place: 'Al Sayliyah', city: 'Al Rayyan', fullName: 'Al Sayliyah, Al Rayyan' },
  
  // Al Wakrah
  { id: 'wakrah-1', place: 'Al Wakrah', city: 'Al Wakrah', fullName: 'Al Wakrah, Al Wakrah' },
  { id: 'wakrah-2', place: 'Al Wukair', city: 'Al Wakrah', fullName: 'Al Wukair, Al Wakrah' },
  { id: 'wakrah-3', place: 'Barwa City', city: 'Al Wakrah', fullName: 'Barwa City, Al Wakrah' },
  { id: 'wakrah-4', place: 'Al Jabal', city: 'Al Wakrah', fullName: 'Al Jabal, Al Wakrah' },
  { id: 'wakrah-5', place: 'Al Wakrah Souq', city: 'Al Wakrah', fullName: 'Al Wakrah Souq, Al Wakrah' },
  
  // Al Khor
  { id: 'khor-1', place: 'Al Khor', city: 'Al Khor', fullName: 'Al Khor, Al Khor' },
  { id: 'khor-2', place: 'Al Thakhira', city: 'Al Khor', fullName: 'Al Thakhira, Al Khor' },
  { id: 'khor-3', place: 'Al Khor Community', city: 'Al Khor', fullName: 'Al Khor Community, Al Khor' },
  
  // Umm Salal
  { id: 'ummsalal-1', place: 'Umm Salal Mohammed', city: 'Umm Salal', fullName: 'Umm Salal Mohammed, Umm Salal' },
  { id: 'ummsalal-2', place: 'Umm Salal Ali', city: 'Umm Salal', fullName: 'Umm Salal Ali, Umm Salal' },
  { id: 'ummsalal-3', place: 'Bu Fasseela', city: 'Umm Salal', fullName: 'Bu Fasseela, Umm Salal' },
  
  // Al Daayen
  { id: 'daayen-1', place: 'Al Daayen', city: 'Al Daayen', fullName: 'Al Daayen, Al Daayen' },
  { id: 'daayen-2', place: 'Lusail City', city: 'Al Daayen', fullName: 'Lusail City, Al Daayen' },
  { id: 'daayen-3', place: 'Al Qutaifiya', city: 'Al Daayen', fullName: 'Al Qutaifiya, Al Daayen' },
  { id: 'daayen-4', place: 'Fox Hills', city: 'Al Daayen', fullName: 'Fox Hills, Al Daayen' },
  { id: 'daayen-5', place: 'Al Kheesa', city: 'Al Daayen', fullName: 'Al Kheesa, Al Daayen' },
  
  // Al Shamal
  { id: 'shamal-1', place: 'Al Ruwais', city: 'Al Shamal', fullName: 'Al Ruwais, Al Shamal' },
  { id: 'shamal-2', place: 'Abu Dhalouf', city: 'Al Shamal', fullName: 'Abu Dhalouf, Al Shamal' },
  { id: 'shamal-3', place: 'Ain Sinan', city: 'Al Shamal', fullName: 'Ain Sinan, Al Shamal' },
  
  // Al Shahaniya
  { id: 'shahaniya-1', place: 'Al Shahaniya', city: 'Al Shahaniya', fullName: 'Al Shahaniya, Al Shahaniya' },
  { id: 'shahaniya-2', place: 'Rawdat Rashed', city: 'Al Shahaniya', fullName: 'Rawdat Rashed, Al Shahaniya' },
  { id: 'shahaniya-3', place: 'Al Gharbiam', city: 'Al Shahaniya', fullName: 'Al Gharbiam, Al Shahaniya' }
];
