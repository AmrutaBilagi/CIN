Act as a world-class SaaS product designer, senior frontend developer and creative UI/UX engineer.

I already have a working CINwise CIN and LLPIN validation website built using React, TypeScript and Vite.

I want you to TRANSFORM my EXISTING WEBSITE into a visually stunning, colourful, premium enterprise SaaS application.

IMPORTANT:
Do not delete my existing working functionality.
Do not rebuild the application from scratch.
First inspect my existing project, components, validation engine and styling.
Preserve the current validation logic and connect all new visual elements to real application data.

The website should look like an established fintech or corporate technology company's commercial product.

# 1. VISUAL DESIGN DIRECTION

Create a unique visual identity for CINwise.

Brand:
CINwise – Corporate Identity Intelligence.

Design style:
- Premium modern SaaS.
- Colourful but professional.
- Elegant gradients.
- Soft glassmorphism in selected areas.
- Beautiful dashboard cards.
- Modern typography.
- Subtle shadows.
- Smooth transitions.
- Rich visual hierarchy.

Colour palette:
- Deep navy: #111827
- Electric blue: #3B82F6
- Purple: #8B5CF6
- Teal: #14B8A6
- Pink: #EC4899
- Background: #F5F7FF
- White: #FFFFFF

Use colourful gradients selectively:
- Blue to purple.
- Purple to pink.
- Teal to blue.

Avoid excessive gradients and visual clutter.

# 2. PREMIUM NAVIGATION

Create an attractive navigation bar.

Include:
- CINwise logo with a custom identity icon.
- Dashboard.
- CIN Validator.
- LLPIN Validator.
- Analytics.
- CIN Guide.
- About.

Add:
- Smooth hover effects.
- Active navigation indicators.
- Responsive mobile navigation.
- A beautiful CTA button.

# 3. HERO SECTION REDESIGN

Create a visually impressive hero section.

Heading:
"Corporate Identity Intelligence, Simplified."

Subtitle:
"Decode, validate and analyse Indian corporate identities with precision."

Add:
- Attractive gradient heading.
- Animated decorative background shapes.
- Floating data elements.
- A small animated validation illustration.
- Primary CTA: Start Validating.
- Secondary CTA: Explore Features.

Use subtle motion and keep text readable.

# 4. ANIMATED DASHBOARD

Create a visually rich analytics dashboard.

Add four animated metric cards:

1. Total identifiers processed.
2. Valid identifiers.
3. Invalid identifiers.
4. Warnings detected.

Requirements:
- Animate number counting when results change.
- Give each card a unique colour accent.
- Use appropriate Lucide icons.
- Add subtle hover lift effects.
- Use gradient icon backgrounds.
- Display percentage changes only if actual historical data exists.

All numbers must come from actual validation results.

Do not insert fake analytics.

# 5. INTERACTIVE GRAPHS

Install and use Recharts.

Create the following charts:

A. DONUT CHART
Title: Validation Distribution.

Display:
- Valid.
- Invalid.
- Warnings.

B. BAR CHART
Title: Entity Breakdown.

Display:
- CIN count.
- LLPIN count.

C. AREA CHART
Title: Validation Activity.

Only display a historical trend if actual timestamped validation history is available. Otherwise show a useful current-session distribution or a clear empty state.

Chart requirements:
- Responsive.
- Smooth animation.
- Custom tooltips.
- Elegant legends.
- Colourful data series.
- Consistent styling.
- Useful empty states.

Charts must update dynamically whenever new validation results are generated.

Never display hardcoded analytics as real user data.

# 6. ADVANCED VALIDATION WORKSPACE

Redesign the main input section.

Make it visually attractive and easy to use.

Include:
- Large modern textarea.
- Gradient border or subtle focus ring.
- Sample input button.
- Clear button.
- Paste helper.
- Number of identifiers detected.
- Animated validate button.
- Loading indicator while processing.

After validation, display a smooth transition to the results dashboard.

Keep the existing validation functionality working.

# 7. PROFESSIONAL RESULTS TABLE

Create a modern data table with:

- Identifier.
- Entity type.
- Status.
- State.
- Incorporation year.
- Company type.
- Action.

Add:
- Search.
- Filters.
- Sorting.
- Pagination.
- Copy button.
- Expandable details.
- Colour-coded validation badges.

Use green for valid, red for invalid and amber for warnings.

On mobile, convert the table into attractive stacked result cards.

# 8. MICRO-ANIMATIONS

Use Framer Motion or Motion for React if compatible with the existing project.

Add:

- Smooth page entrance animations.
- Staggered card appearances.
- Button hover animations.
- Card hover lift.
- Number counting animations.
- Smooth modal transitions.
- Animated chart appearance.
- Subtle floating background decorations.
- Loading skeletons.
- Smooth scrolling.

Animations must feel refined and professional.

Respect prefers-reduced-motion accessibility settings.

Avoid constant distracting movement.

# 9. UNIQUE FEATURES

Add a beautiful feature section highlighting:

- Smart CIN decoding.
- LLPIN recognition.
- Bulk validation.
- Detailed error detection.
- Instant analytics.
- CSV export.

Create attractive feature cards with individual icon colours and hover animations.

Add an interactive CIN structure visualisation showing how the 21 characters are divided into sections.

Add a sample data experience that allows visitors to explore the application.

# 10. ADD A PREMIUM EMPTY STATE

Before the user validates anything, the dashboard should not look empty or broken.

Show:
- An attractive welcome message.
- A brief explanation.
- Sample data CTA.
- A visual explanation of the validation workflow.
- A clean placeholder for analytics.

Never display fake validation counts.

# 11. RESPONSIVENESS

Make every section responsive.

Desktop:
- Spacious dashboard.
- Multi-column metric cards.
- Full analytics charts.
- Professional data table.

Tablet:
- Two-column cards.
- Responsive chart layout.

Mobile:
- Collapsible navigation.
- Single-column cards.
- Full-width input.
- Compact charts.
- Mobile-friendly result cards.
- Touch-friendly buttons.

# 12. TECHNICAL REQUIREMENTS

Use:
- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Recharts.
- Motion for React where useful.

Before installing packages, inspect the existing dependencies.

Do not install duplicate or unnecessary packages.

Keep components modular.

Suggested components:
- DashboardHeader.
- HeroSection.
- MetricCard.
- ValidationChart.
- EntityChart.
- ValidationWorkspace.
- ResultsTable.
- FeatureSection.
- CINBreakdown.
- Footer.

Maintain separation between business logic and presentation.

# 13. QUALITY CHECK

After implementation:

1. Run the application.
2. Fix all TypeScript errors.
3. Fix all build errors.
4. Test all existing CIN and LLPIN validation functionality.
5. Test charts with real validation results.
6. Test empty and invalid states.
7. Check desktop and mobile responsiveness.
8. Check that every button performs its intended action.
9. Ensure no fake statistics are displayed.
10. Review the overall visual consistency.

Do not stop after changing colours.

I want a complete, cohesive, polished redesign that looks like a premium commercial SaaS product.

First inspect my existing codebase and provide a brief implementation plan. Then implement the redesign in manageable stages while preserving the existing functionality.