const STATE_CODES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli",
  DD: "Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};

const COMPANY_TYPES = {
  GOI: "Union Government Company",
  SGC: "State Government Company",
  PLC: "Public Limited Indian Non-Government Company",
  PTC: "Private Limited Indian Non-Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company"
};

export function validateCIN(input) {
  const cin = input.trim().toUpperCase();

  const result = {
    input,
    identifier: cin,
    entityType: "Company",
    isValid: false,
    errors: [],
    warnings: [],
    listingStatus: "Unavailable",
    state: "Unavailable",
    incorporationYear: "Unavailable",
    companyType: "Unavailable",
    industryCode: "Unavailable",
    registrationNumber: "Unavailable"
  };

  if (cin.length !== 21) {
    result.errors.push(
      `CIN must contain exactly 21 characters. Found ${cin.length}.`
    );
    return result;
  }

  if (!/^[A-Z0-9]{21}$/.test(cin)) {
    result.errors.push(
      "CIN can contain only uppercase letters and numbers."
    );
    return result;
  }

  const listing = cin[0];
  const industry = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const yearText = cin.slice(8, 12);
  const typeCode = cin.slice(12, 15);
  const registration = cin.slice(15, 21);

  result.industryCode = industry;
  result.registrationNumber = registration;

  // Listing status
  if (listing === "L") {
    result.listingStatus = "Listed";
  } else if (listing === "U") {
    result.listingStatus = "Unlisted";
  } else {
    result.errors.push(
      "The first character must be L (Listed) or U (Unlisted)."
    );
  }

  // Industry code
  if (!/^\d{5}$/.test(industry)) {
    result.errors.push(
      "The industry code must contain five digits."
    );
  }

  // State code
  if (STATE_CODES[stateCode]) {
    result.state = STATE_CODES[stateCode];
  } else {
    result.errors.push(
      `Invalid or unsupported state code: ${stateCode}.`
    );
  }

  // Incorporation year
  const year = Number(yearText);
  const currentYear = new Date().getFullYear();

  if (
    !/^\d{4}$/.test(yearText) ||
    year < 1850 ||
    year > currentYear
  ) {
    result.errors.push(
      "The incorporation year is not valid."
    );
  } else {
    result.incorporationYear = year;
  }

  // Company type
  if (COMPANY_TYPES[typeCode]) {
    result.companyType = COMPANY_TYPES[typeCode];
  } else {
    result.errors.push(
      `Invalid or unsupported company type code: ${typeCode}.`
    );
  }

  // Registration number
  if (!/^\d{6}$/.test(registration)) {
    result.errors.push(
      "The ROC registration number must contain six digits."
    );
  }

  result.isValid = result.errors.length === 0;

  return result;
}

export function validateLLPIN(input) {
  const llpin = input.trim().toUpperCase();

  const result = {
    input,
    identifier: llpin,
    entityType: "LLP",
    isValid: false,
    errors: [],
    warnings: [],
    classification: "Limited Liability Partnership",
    state: "Not encoded in LLPIN",
    incorporationYear: "Not encoded in LLPIN"
  };

  if (!/^[A-Z]{3}-\d{4}$/.test(llpin)) {
    result.errors.push(
      "LLPIN must follow the expected format: three letters, a hyphen, and four digits (AAA-1234)."
    );
  } else {
    result.isValid = true;
  }

  return result;
}

export function validateIdentifier(input) {
  const value = input.trim().toUpperCase();

  if (value.includes("-")) {
    return validateLLPIN(input);
  }

  return validateCIN(input);
}