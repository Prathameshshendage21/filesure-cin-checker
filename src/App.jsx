import { useState } from 'react'
import { validateIdentifier } from './utils/cinValidator'
import './App.css'

const MAX_IDENTIFIERS = 500

const SAMPLE_DATA = `L17110MH1973PLC019786
U74900DL2015PTC282029
L65990MH1994PLC080618
U24230MH2005PTC152120
AAB-4321
AB-1234
ABCD-1234
INVALID123`

function App() {
  const [identifiers, setIdentifiers] = useState('')
  const [results, setResults] = useState([])
  const [inputError, setInputError] = useState('')
  const [notice, setNotice] = useState('')
  const [copyMessage, setCopyMessage] = useState('')

  const parsedIds = identifiers
    .split(/\r?\n/)
    .map((id) => id.trim())
    .filter(Boolean)

  const lineCount = parsedIds.length
  const validCount = results.filter((result) => result.isValid).length
  const invalidCount = results.length - validCount

  const handleSubmit = () => {
    setInputError('')
    setNotice('')
    setCopyMessage('')

    if (!identifiers.trim()) {
      setInputError('Please enter at least one CIN or LLPIN.')
      setResults([])
      return
    }

    if (lineCount > MAX_IDENTIFIERS) {
      setInputError(`Maximum allowed identifiers: ${MAX_IDENTIFIERS}.`)
      setResults([])
      return
    }

    const duplicateCounts = {}

    parsedIds.forEach((id) => {
      const normalized = id.toUpperCase()
      duplicateCounts[normalized] = (duplicateCounts[normalized] || 0) + 1
    })

    const duplicates = Object.entries(duplicateCounts)
      .filter(([, count]) => count > 1)

    const validatedResults = parsedIds.map((id) => ({
      ...validateIdentifier(id),
      duplicate: duplicateCounts[id.toUpperCase()] > 1
    }))

    setResults(validatedResults)

    if (duplicates.length > 0) {
      setNotice(
        `${duplicates.length} duplicate identifier(s) detected. They are included separately in the results.`
      )
    }
  }

  const handleClear = () => {
    setIdentifiers('')
    setResults([])
    setInputError('')
    setNotice('')
    setCopyMessage('')
  }

  const handleLoadSample = () => {
    setIdentifiers(SAMPLE_DATA)
    setResults([])
    setInputError('')
    setNotice('Sample identifiers loaded. Click Validate to test them.')
    setCopyMessage('')
  }

  const handleCopyResults = async () => {
    if (!results.length) return

    const report = results.map((result, index) => {
      return [
        `IDENTIFIER ${index + 1}: ${result.identifier}`,
        `Status: ${result.isValid ? 'Valid format' : 'Invalid format'}`,
        `Entity type: ${result.entityType}`,
        `State: ${result.state || 'Unavailable'}`,
        `Incorporation year: ${result.incorporationYear || 'Unavailable'}`,
        `Company type: ${result.companyType || 'Unavailable'}`,
        `Listing status: ${result.listingStatus || 'Unavailable'}`,
        `Industry code: ${result.industryCode || 'Unavailable'}`,
        `Registration number: ${result.registrationNumber || 'Unavailable'}`,
        `Errors: ${(result.errors || []).join('; ') || 'None'}`,
        `Warnings: ${(result.warnings || []).join('; ') || 'None'}`
      ].join('\n')
    }).join('\n\n')

    const summary = [
      'FILESURE CIN CHECKER',
      'VALIDATION REPORT',
      '',
      `Total identifiers: ${results.length}`,
      `Valid formats: ${validCount}`,
      `Invalid formats: ${invalidCount}`,
      '',
      report,
      '',
      'Note: Format validation does not confirm MCA registration or active status.'
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summary)
      setCopyMessage('Results copied successfully!')
    } catch {
      setCopyMessage('Unable to copy. Please check browser clipboard permissions.')
    }
  }

  const handleExportCSV = () => {
    if (!results.length) return

    const headers = [
      'Identifier',
      'Entity Type',
      'Format Status',
      'Duplicate',
      'Listing Status',
      'State',
      'Incorporation Year',
      'Company Type',
      'Industry Code',
      'Registration Number',
      'Errors',
      'Warnings'
    ]

    const escapeCSV = (value) =>
      `"${String(value ?? '').replace(/"/g, '""')}"`

    const rows = results.map((result) => [
      result.identifier,
      result.entityType,
      result.isValid ? 'Valid format' : 'Invalid format',
      result.duplicate ? 'Yes' : 'No',
      result.listingStatus,
      result.state,
      result.incorporationYear,
      result.companyType,
      result.industryCode,
      result.registrationNumber,
      (result.errors || []).join('; '),
      (result.warnings || []).join('; ')
    ])

    const csv = [
      headers.map(escapeCSV).join(','),
      ...rows.map((row) => row.map(escapeCSV).join(','))
    ].join('\r\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'filesure-validation-results.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <span>FileSure</span>
          <span className="brand-divider">|</span>
          <span className="tool-name">CIN Checker</span>
        </div>

        <div className="nav-label">
          <span className="status-dot"></span>
          Company Identification Tool
        </div>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <div className="eyebrow">COMPANY & LLP VERIFICATION</div>

          <h1>
            Know your company's
            <br />
            <span>identity instantly.</span>
          </h1>

          <p className="hero-description">
            Decode Corporate Identification Numbers and LLP Identification
            Numbers. Check formats, understand company details and identify
            errors in seconds.
          </p>
        </section>

        <section className="checker-card">
          <div className="card-heading">
            <div>
              <h2>Enter identification numbers</h2>
              <p>Paste one or multiple CINs or LLPINs below.</p>
            </div>
            <span className="format-badge">Bulk supported</span>
          </div>

          <label htmlFor="identifier-input">CIN / LLPIN NUMBERS</label>

          <textarea
            id="identifier-input"
            value={identifiers}
            onChange={(event) => {
              setIdentifiers(event.target.value)
              setResults([])
              setInputError('')
              setNotice('')
              setCopyMessage('')
            }}
            placeholder={'Enter one identifier per line...\n\nExample:\nL17110MH1973PLC019786'}
            spellCheck="false"
          />

          <div className="input-footer">
            <span>{lineCount} / {MAX_IDENTIFIERS} identifiers</span>

            <div className="input-actions">
              <button className="sample-button" onClick={handleLoadSample}>
                Load examples
              </button>
              <button className="clear-button" onClick={handleClear}>
                Clear all
              </button>
            </div>
          </div>

          {inputError && (
            <div className="input-error">{inputError}</div>
          )}

          {notice && (
            <div className="input-notice">{notice}</div>
          )}

          <button
            className="validate-button"
            onClick={handleSubmit}
            disabled={!identifiers.trim()}
          >
            Validate identifiers <span>→</span>
          </button>

          <p className="privacy-note">
            Format validation happens locally in your browser.
          </p>
        </section>

        {results.length > 0 && (
          <section className="results-section">
            <div className="results-heading">
              <div>
                <h2>Validation results</h2>
                <p>Review the decoded identification details below.</p>
              </div>
              <span>{results.length} checked</span>
            </div>

            <div className="export-actions">
              <button className="export-button" onClick={handleCopyResults}>
                Copy results
              </button>

              <button className="export-button" onClick={handleExportCSV}>
                ↓ Download CSV
              </button>
            </div>

            {copyMessage && (
              <div className="input-notice" role="status">
                {copyMessage}
              </div>
            )}

            <div className="summary-grid">
              <SummaryBox label="Total identifiers" value={results.length} />
              <SummaryBox label="Valid formats" value={validCount} type="valid" />
              <SummaryBox label="Invalid formats" value={invalidCount} type="invalid" />
            </div>

            {results.map((result, index) => (
              <article
                className="result-card"
                key={`${result.identifier}-${index}`}
              >
                <div className="result-top">
                  <div>
                    <span className="result-index">
                      IDENTIFIER {index + 1}
                    </span>
                    <h3>{result.identifier || '(Empty)'}</h3>
                  </div>

                  <span
                    className={`result-status ${
                      result.isValid ? 'valid' : 'invalid'
                    }`}
                  >
                    {result.isValid ? '✓ Valid format' : '✕ Invalid format'}
                  </span>
                </div>

                {result.duplicate && (
                  <div className="duplicate-warning">
                    Duplicate identifier: this value appears more than once.
                  </div>
                )}

                <div className="detail-grid">
                  <Detail label="Entity type" value={result.entityType} />

                  {result.entityType === 'Company' && (
                    <>
                      <Detail label="Listing status" value={result.listingStatus} />
                      <Detail label="State" value={result.state} />
                      <Detail label="Incorporation year" value={result.incorporationYear} />
                      <Detail label="Company type" value={result.companyType} />
                      <Detail label="Industry code" value={result.industryCode} />
                      <Detail label="ROC registration number" value={result.registrationNumber} />
                    </>
                  )}

                  {result.entityType === 'LLP' && (
                    <>
                      <Detail label="Entity classification" value={result.classification} />
                      <Detail label="State" value={result.state} />
                      <Detail label="Incorporation year" value={result.incorporationYear} />
                    </>
                  )}
                </div>

                {result.errors?.length > 0 && (
                  <div className="error-box">
                    <strong>Issues found</strong>
                    <ul>
                      {result.errors.map((error, errorIndex) => (
                        <li key={errorIndex}>{error}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.warnings?.length > 0 && (
                  <div className="warning-box">
                    <strong>Reference warnings</strong>
                    <ul>
                      {result.warnings.map((warning, warningIndex) => (
                        <li key={warningIndex}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.isValid && (
                  <p className="success-note">
                    The identifier matches the configured format checks.
                  </p>
                )}
              </article>
            ))}

            <p className="disclaimer">
              A valid format does not confirm that an entity is registered,
              active or currently listed. Verify official records through MCA.
            </p>
          </section>
        )}

        <section className="info-section">
          <InfoItem number="01" title="Enter identifiers" text="Paste CINs and LLPINs, one per line." />
          <InfoItem number="02" title="Check the format" text="Identify incorrect formats and invalid codes." />
          <InfoItem number="03" title="Understand the result" text="View decoded company identification details." />
        </section>

        <footer className="footer">
          <span>FileSure CIN Checker</span>
          <span>Company identification made simpler.</span>
        </footer>
      </main>
    </div>
  )
}

function SummaryBox({ label, value, type }) {
  return (
    <div className={`summary-box ${type ? `${type}-summary` : ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <strong>{value || 'Unavailable'}</strong>
    </div>
  )
}

function InfoItem({ number, title, text }) {
  return (
    <div className="info-item">
      <div className="info-number">{number}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export default App