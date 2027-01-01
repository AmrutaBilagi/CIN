# CINwise

CINwise is a frontend-only workspace for checking the structure of Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs), decoding supported CIN fields, and reviewing input errors.

## Development

```sh
npm install
npm run dev
```

## Quality checks

```sh
npm test
npm run lint
npm run build
```

## Project structure

- `src/components/` — page sections and the validation workspace.
- `src/features/validation/components/` — current-run analytics, lazily loaded charts, responsive results, and detail dialog.
- `src/services/validation/` — input normalization, CIN/LLPIN validation, decoding, reference data, and issue generation.
- `src/types/` — shared validation result and issue types.
- `src/services/validation/__tests__/` — focused validation-engine tests.

The dashboard charts use only the results from the current validation run. CINwise does not retain timestamped history, so the activity panel stays an explicit empty state rather than showing invented trends. Motion effects respect the user's reduced-motion preference.

The header theme control supports light and dark appearances, follows the system preference on first visit, and remembers an explicit choice in local storage. In-page navigation uses a shared scroll offset so section headings remain clear of the sticky header.

## Validation scope

Checks are performed locally in the browser. A format-valid identifier is not proof that an entity exists, is active, or is registered with the Ministry of Corporate Affairs (MCA); CINwise does not perform live MCA verification.

The bundled state and company-classification references are deliberately conservative. Well-formed codes that are not in the reference list are reported as warnings rather than invalidated. Industry codes are checked for their five-digit structure; no industry description is inferred without a bundled authoritative mapping. LLPIN validation checks the three-letter/four-digit format only.

The format and reference research uses the MCA's [Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html), [Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html), and [Master Data Services](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html), with state-subdivision context from [ISO 3166-2](https://www.iso.org/obp/ui/#iso:code:3166:IN) and industry-code context from [MoSPI's National Industrial Classification](https://www.mospi.gov.in/classification-standards/national-industrial-classification).
