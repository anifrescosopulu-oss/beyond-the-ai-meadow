// Edit the case-study text and verified links here. Personal evidence is supplied
// by the author; attach redacted originals before treating it as independently verified.
export const resources = {
  home: 'https://syntrofai.com/', platform: 'https://platform.syntrofai.com/',
  docs: 'https://docs.syntrofai.com/docs/introduction/',
  zendeskCx: 'https://www.zendesk.com/blog/customer-experience/relationships/why-companies-should-invest-in-the-customer-experience/',
  agents: 'https://docs.syntrofai.com/docs/agents/', teams: 'https://docs.syntrofai.com/docs/teams/',
};
export const chapters = [
  ['welcome', 'Welcome · Issue 01'], ['meet', 'Introduction · SyntrofAI'], ['cx', '01 · Customer experience'],
  ['industries', '02 · Eight little worlds'], ['finance', '03 · Finance scenario'], ['journey', 'Registration journey'],
  ['journal', '04 · Field journal'], ['garden', '05 · Proposed solutions'], ['prototypes', 'Try an idea'],
  ['implementation', '06 · Implementation'], ['measures', '07 · Success measures'],
  ['guestbook', 'Guestbook & testing'], ['conclusion', '08 · Conclusion & evidence'],
] as const;
export const industries = [
  { name: 'Agencies & Recruiting', slug: 'agencies-recruiting', object: 'The hiring notice', motif: 'agency', description: 'Company and candidate profiles, hiring signals, and research.', process: ['Gather company and candidate context.', 'Review hiring signals and research sources.', 'Check the prepared information before acting.'] },
  { name: 'Finance & Accounting', slug: 'finance-accounting', object: 'The little ledger', motif: 'finance', description: 'Statements, ledgers, cash tie-outs, KYC, payment exceptions, fee audits, and month-end reporting.', process: ['Compare statements with ledger records.', 'Trace exceptions and fee differences to source evidence.', 'Bring the workpaper to a human approval point.'] },
  { name: 'Freight & Logistics', slug: 'freight-logistics', object: 'The delivery wagon', motif: 'freight', description: 'Tenders, shipment information, and carrier overbilling.', process: ['Read tender and shipment information.', 'Compare carrier invoices with agreed charges.', 'Prepare discrepancies for review.'] },
  { name: 'Legal & Advisory', slug: 'legal-advisory', object: 'The library book', motif: 'legal', description: 'Firm templates, document review, and statutory or court deadlines.', process: ['Start with the firm’s templates and source documents.', 'Identify review points and relevant deadlines.', 'Keep legal judgment with the responsible professional.'] },
  { name: 'Insurance & Brokerage', slug: 'insurance-brokerage', object: 'The umbrella', motif: 'insurance', description: 'ACORD extraction and bound-policy audits.', process: ['Read the ACORD packet.', 'Compare extracted information with bound-policy lines.', 'Present discrepancies for a broker’s review.'] },
  { name: 'Real Estate & Property Management', slug: 'real-estate-ops', object: 'The cottage keys', motif: 'property', description: 'Lease abstraction and common-area maintenance (CAM) bill audits.', process: ['Read the lease and supporting records.', 'Summarise obligations and compare CAM bills.', 'Review source-linked differences before a decision.'] },
  { name: 'Manufacturing & Supply', slug: 'manufacturing-supply', object: 'The workshop parcel', motif: 'manufacturing', description: 'Purchase order processing and supplier invoice matching.', process: ['Read the customer purchase order.', 'Compare supplier invoices with order records.', 'Review mismatches before processing.'] },
  { name: 'Healthcare Operations', slug: 'healthcare-ops', object: 'The care satchel', motif: 'healthcare', description: 'Benefits verification and delayed payer claims.', process: ['Check benefits information in the appropriate sources.', 'Identify delayed claims and their available records.', 'Prepare administrative follow-up for authorised review.'] },
] as const;
export const findings = [
  { kind: 'Reported email evidence', title: 'A manual review stage was communicated', text: 'On 27 December 2026, SyntrofAI confirmed that the author’s Starter registration was in its review queue. The email said each workspace was reviewed personally before access was opened and that a direct link would be emailed after approval. This communicated a review process, not a guarantee of approval.', evidence: 'SyntrofAI email dated 27 December 2026 · reviewed in author’s Gmail · redacted copy not attached' },
  { kind: 'Reported email evidence', title: 'The later eligibility decision', text: 'On 30 December 2026, SyntrofAI said the pending individual account had been removed because workspace access was currently open only to established B2B companies and operating teams. It said personal or individual accounts were not being opened and invited applicants representing a B2B company to submit a new request with company details. The author therefore did not receive workspace access and could not enter or test the product.', evidence: 'SyntrofAI email dated 30 December 2026 · reviewed in author’s Gmail · redacted copy not attached' },
  { kind: 'Open question', title: 'What does an invitation unlock?', text: 'The invitation-code purpose and the three-company limit needed clarification. Their actual rules are not established by this case study.', evidence: 'Author’s onboarding questions · invitation model unconfirmed' },
  { kind: 'Personal observation', title: 'Documentation as a guide', text: 'Official Agents and Teams documentation helped the author understand how to begin setting up specialists and groups.', evidence: 'Official Agents / Teams documentation + author reflection' },
  { kind: 'Company-published description', title: 'Evidence before action', text: 'Public finance materials describe source-linked evidence and human approval. This is a published product description, not a workflow independently tested here.', evidence: 'Official Finance & Accounting industry page' },
];
export const recommendations = [
  ['Make the waiting visible', 'An access tracker could explain the current status, the next step, and where to find updates—without promising an unconfirmed timeframe.'],
  ['Give the invitation a little context', 'Explain who needs a code, where it comes from, and how company limits apply, subject to confirming the actual invitation model.'],
  ['Let evidence lead the way', 'A short walkthrough could help people locate work logs, source records, and approval points.'],
  ['Plant a small first task', 'Use safe sample data for a guided first task so a new user can practise checking evidence before approving.'],
] as const;
export const sampleRows = [
  { label: 'Statement · sample line 01', amount: '100.00', result: 'Matches the sample ledger' },
  { label: 'Statement · sample line 02', amount: '42.10', result: 'No matching sample ledger entry · review needed' },
];
export function advanceWorkflow(step: number, reviewed: boolean) {
  if (step === 1 && !reviewed) return 1;
  return Math.min(step + 1, 3);
}
