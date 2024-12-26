// eslint-disable-next-line import/no-unused-modules
export const validatePassportNumber = (passport: string) => {
  const passportRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9]{6,9}$/;
  return passportRegex.test(passport);
};
