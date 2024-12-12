export const validatePassportNumber = (passport: string) => {
  const passportRegex = /^[a-zA-Z0-9]{6,9}$/;
  return passportRegex.test(passport);
};
