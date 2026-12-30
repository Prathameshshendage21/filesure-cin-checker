# FileSure — CIN & LLPIN Checker

A lightweight, responsive web application that validates Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN) in bulk.

**Live Demo:** https://filesure-cin-checker-sigma.vercel.app

**GitHub Repository:** https://github.com/Prathameshshendage21/filesure-cin-checker

## Project Overview

FileSure is designed to simplify the structural validation of company and LLP identification numbers in India.

Users can enter multiple CINs and LLPINs, one per line, and receive instant validation results with decoded identification details and specific formatting errors.

The application is designed for professionals such as Chartered Accountants, lawyers, business owners and individuals who regularly work with corporate identification numbers.

## Key Features

- **Bulk Validation:** Validate multiple CINs and LLPINs simultaneously.
- **CIN Validation:** Checks the 21-character CIN structure and individual components.
- **LLPIN Validation:** Checks the expected LLPIN structure.
- **Detailed Error Messages:** Identifies incorrect length, unsupported state codes, invalid company types and incorporation years.
- **CIN Decoding:** Extracts listing status, industry code, state, incorporation year, company type and registration number.
- **Duplicate Detection:** Identifies repeated identifiers in bulk input.
- **CSV Export:** Download validation results for further analysis.
- **Copy Results:** Copy a complete validation report.
- **Input Protection:** Handles empty input and limits bulk submissions to 500 identifiers.
- **Responsive Interface:** Designed for desktop and mobile screens.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Validation logic and application functionality |
| Vite | Development server and build tool |
| CSS | Styling and responsive design |
| Git & GitHub | Version control and source code management |
| Vercel | Application deployment |

## How It Works

### 1. Input

Users enter CINs or LLPINs into the input field, with one identifier per line.

### 2. Identification

The application identifies the identifier type and selects the appropriate validation function.

### 3. Validation

For CINs, the application checks:

- Character length.
- Listing status character.
- Industry code structure.
- State code.
- Incorporation year.
- Company type code.
- Registration number.

For LLPINs, the application checks the expected structural pattern.

### 4. Results

The application displays:

- Valid or invalid format.
- Entity type.
- Decoded company information where available.
- Specific validation errors.
- Duplicate warnings.

### 5. Export

Users can copy the complete validation report or download results in CSV format.

## Project Structure

```text
filesure-cin-checker/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── utils/
│   │   └── cinValidator.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Local Setup

**Prerequisites:**
- Node.js
- npm
- Git

Clone the repository:

```bash
git clone https://github.com/Prathameshshendage21/filesure-cin-checker.git
```

Navigate to the project directory:

```bash
cd filesure-cin-checker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Validation Examples

Example CIN:

```text
L17110MH1973PLC019786
```

Example LLPIN:

```text
AAB-4321
```

These examples demonstrate structural validation only. Passing validation does not establish that an identifier belongs to an actually registered entity.

## Limitations

- The application performs local structural and format validation.
- It does not connect to the Ministry of Corporate Affairs (MCA) database.
- It does not verify whether a company or LLP actually exists.
- It cannot confirm current company status or active registration.
- It does not independently verify current stock-exchange listing status.
- LLPIN validation checks the configured format and does not establish registration authenticity.

For official company and LLP information, users should verify records through the Ministry of Corporate Affairs.

## Future Improvements

- Integration with official MCA data sources, subject to availability and access permissions.
- Actual company and LLP registration verification.
- Current company status verification.
- Enhanced validation and reporting.
- Advanced filtering and search functionality.

## Disclaimer

FileSure is an independent format-validation tool and is not affiliated with or endorsed by the Ministry of Corporate Affairs (MCA).

A valid format does not confirm that an entity is registered, active or currently listed.

---

**Developed by Prathamesh Shendage**

B.Tech — Computer Science Engineering (Artificial Intelligence & Analytics)
