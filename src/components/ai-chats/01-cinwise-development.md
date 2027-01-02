Pushed the CINwise project to [`AmrutaBilagi/CIN`](https://github.com/AmrutaBilagi/CIN), branch `main`.

Commit: `3e68553` — *Build CINwise corporate identity validation platform*. Verified the remote branch points to this commit. The separate nested Vite starter at `cinwise/` was left local and not included.


# PROJECT: CINWISE – CORPORATE IDENTITY INTELLIGENCE PLATFORM

Act as a senior full-stack software engineer, UI/UX designer, product architect and QA engineer working at a professional SaaS company.

I want to build a production-quality web application called **CINwise – Corporate Identity Intelligence**.

This is a real-world corporate compliance utility intended for Chartered Accountants, lawyers, company secretaries, finance professionals and business owners in India.

The application must look and feel like a product built by an established software company, not a student assignment or a generic AI-generated website.

## 1. TECH STACK

Use:

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React for icons
- React Router if multiple pages are needed
- Recharts only if useful for visual analytics
- Vitest for unit testing

Initially, build a frontend-only application with a modular validation engine. Do not introduce an unnecessary backend or database.

Use clean, reusable, maintainable components.

## 2. BRAND IDENTITY AND DESIGN

Brand: CINwise

Tagline: Corporate Identity Intelligence

Create a premium enterprise SaaS design.

Colour palette:
- Primary navy: #142B4A
- Secondary navy: #203B5D
- Accent teal: #0D9488
- Background: #F7F9FC
- White: #FFFFFF
- Main text: #172033
- Secondary text: #64748B
- Success: #15803D
- Error: #DC2626
- Warning: #D97706

Typography:
- Use Inter or a similar modern professional font.
- Establish a clear typography hierarchy.
- Use readable font sizes.
- Maintain consistent line heights.

Design requirements:
- Premium corporate appearance.
- Consistent spacing throughout the application.
- Subtle borders and shadows.
- Beautiful buttons and input fields.
- Carefully designed empty states.
- Elegant hover and focus states.
- Professional tables and dashboard cards.
- Responsive layout for laptops, tablets and smartphones.
- Accessible colour contrast.
- Avoid excessive gradients, unnecessary animations, oversized headings and decorative elements.

The UI must be polished enough to be presented as a real commercial SaaS product.

## 3. WEBSITE STRUCTURE

Create the following sections.

### A. Navigation bar

Include:
- CINwise logo and icon.
- Home.
- CIN Validator.
- LLPIN Validator.
- CIN Format Guide.
- About.

The navbar should be clean, sticky if appropriate, and responsive.

On mobile, use a proper hamburger menu.

### B. Hero section

Main heading:

"Validate. Decode. Understand."

Supporting heading:

"Your intelligent workspace for Indian corporate identity verification."

Description:

"Instantly analyse Corporate Identity Numbers and LLP Identification Numbers. Validate formats, decode corporate information and identify errors in seconds."

Add:
- Primary CTA: Start Validation.
- Secondary CTA: Explore CIN Format.

Use a subtle professional visual or abstract corporate illustration. Avoid generic stock photography.

### C. Main validation workspace

This is the most important section.

Design a premium validation workspace with:

- A large textarea.
- Placeholder showing example CIN and LLPIN inputs.
- One identifier per line.
- Character count.
- Identifier count.
- Clear button.
- Load sample data button.
- Paste-friendly interface.
- Validate button.

Example:

L17110MH1973PLC019786
AAA-1234

Display a small helper message explaining that multiple identifiers can be pasted together.

Do not make the input section visually cluttered.

### D. Summary dashboard

After validation, display four summary cards:

1. Total identifiers.
2. Valid identifiers.
3. Invalid identifiers.
4. Warnings.

Use simple icons and clear numbers.

The cards should update dynamically from actual validation results.

### E. Validation results

Create a professional results table.

Columns:

- Serial number.
- Identifier.
- Entity type.
- Validation status.
- Listing status.
- State.
- Incorporation year.
- Company classification.
- Actions.

Provide:
- Search.
- Status filters.
- CIN/LLPIN filters.
- Sorting.
- Pagination for large datasets.
- View details action.
- Copy identifier action.

On smaller screens, use responsive result cards rather than forcing a wide table.

### F. Detailed result view

When a user clicks View Details, show a clean expandable panel or modal.

For CIN, display:

- Original CIN.
- Entity type.
- Listing status.
- Industry code.
- State.
- Incorporation year.
- Company classification.
- ROC registration number.
- Validation result.
- All detected errors and warnings.

For LLPIN, display:

- Original LLPIN.
- Entity type.
- Format validation.
- Applicable information.
- Information not encoded in the identifier.

Clearly distinguish format validity from official MCA registration verification.

### G. CIN Format Guide

Create an educational section explaining the 21-character CIN structure.

Use a visual segmented CIN example.

Explain:
- Listing status.
- Industry code.
- State code.
- Incorporation year.
- Company classification.
- Registration number.

Include a separate explanation for LLPIN.

### H. Footer

Include:
- CINwise branding.
- About.
- CIN format guide.
- Privacy note.
- Disclaimer.
- Copyright.

Use a professional minimal footer.

## 4. VALIDATION ENGINE

Keep validation logic completely separate from UI components.

Create separate TypeScript modules for:

- CIN validation.
- LLPIN validation.
- CIN decoding.
- Input normalisation.
- Reference data.
- Error generation.

CIN must be checked for its 21-character structure.

Validate each component independently:

1. Listing status.
2. Industry code.
3. State code.
4. Incorporation year.
5. Company classification.
6. Registration number.

Research the official and reliable reference information before creating mappings.

Do not invent state codes, company classifications or industry descriptions.

Do not assume that every unknown code is necessarily an invalid identifier. Distinguish unrecognised codes from confirmed invalid values.

LLPIN must be validated separately using its researched official format.

Important:
- CIN and LLPIN must be automatically classified.
- Trim leading and trailing spaces.
- Normalise lowercase input appropriately.
- Handle duplicate identifiers.
- Return multiple errors for one identifier.
- Explain every detected error clearly.
- Handle empty lines.
- Handle very large input lists efficiently.

A correctly formatted identifier must not be presented as proof that a company or LLP exists.

Do not claim live MCA verification without a genuine official data source.

## 5. ERROR HANDLING AND USER EXPERIENCE

Design all application states:

- Initial empty state.
- Empty submission.
- Invalid identifier.
- Partially recognised identifier.
- Duplicate identifier.
- Very long input.
- Large result list.
- No search results.
- Successful validation.
- Loading state where relevant.

Use clear, human-readable error messages.

Example:

Invalid CIN

Reason:
- Expected 21 characters.
- Received 19 characters.

Do not show technical errors or stack traces to users.

## 6. ADDITIONAL FEATURES

After the core functionality works, implement:

- Export results to CSV.
- Copy individual results.
- Clear all input.
- Sample input generator.
- Search results.
- Filter by validation status.
- Filter by entity type.
- Duplicate detection.
- Mobile-friendly results.
- Optional CSV/TXT file import.

All features must work. Do not create decorative buttons that do nothing.

## 7. CODE QUALITY AND ARCHITECTURE

Use a professional folder structure.

Separate:
- UI components.
- Pages.
- Validation services.
- Reference data.
- Utility functions.
- Types and interfaces.
- Tests.

Avoid:
- A huge App.tsx file.
- Duplicated code.
- Hardcoded validation logic inside JSX.
- Unnecessary dependencies.
- Fake validation results.
- Unused components.

Use TypeScript types properly.

## 8. TESTING

Write automated tests for:

- Valid CIN.
- Invalid CIN length.
- Invalid listing character.
- Invalid state code.
- Invalid year.
- Unknown company classification.
- Valid LLPIN.
- Invalid LLPIN.
- Empty input.
- Whitespace handling.
- Duplicate identifiers.
- Mixed CIN and LLPIN inputs.
- Large input lists.

Test actual validation logic, not just UI rendering.

## 9. PERFORMANCE AND RESPONSIVENESS

The application should:
- Work on Chrome and modern browsers.
- Work on mobile, tablet and desktop.
- Handle hundreds of identifiers without freezing.
- Avoid unnecessary re-renders.
- Have accessible controls.
- Maintain consistent layout at different screen widths.

## 10. IMPORTANT DEVELOPMENT INSTRUCTIONS

Do not generate the entire project blindly in one step.

First:
1. Inspect the current VS Code workspace.
2. Explain the architecture.
3. Create the project structure.
4. Set up dependencies.
5. Build the design system.
6. Implement the homepage.
7. Implement the validation engine.
8. Connect the UI and validation logic.
9. Add testing.
10. Review and improve the entire application.

After each major stage:
- Explain which files were created.
- Explain important technical decisions.
- Run the application.
- Fix compilation errors.
- Check responsive behaviour.
- Ask for my approval before moving to the next major stage.

Prioritise correctness, professional design, accessibility, maintainability and user experience.

The final result should look like a genuine corporate SaaS platform ready for a professional product demonstration.

Start with project architecture and setup. Do not skip the planning stage.
