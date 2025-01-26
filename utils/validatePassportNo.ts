// eslint-disable-next-line import/no-unused-modules
export const validatePassportNumber = (passport: string) => {
  const passportRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9]{6,9}$/;
  return passportRegex.test(passport);
};

export const validateQidNumber = (qid: string) => {
  const qidRegex = /^\d{11}$/; // Matches exactly 11 numeric digits
  return qidRegex.test(qid);
};

export const validateFeiNumber = (feiNumber: string) => {
  const feiRegex = /^[a-zA-Z0-9]+$/; // Matches alphanumeric characters (letters and digits)
  return feiRegex.test(feiNumber);
};