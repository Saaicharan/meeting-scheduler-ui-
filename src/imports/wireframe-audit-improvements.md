Perform a structural audit and improvement pass on the wireframes.

Do the following steps systematically.

Step 1 — Validate Feature Alignment

Check that the generated UI strictly matches the MVP requirements.

Ensure the design includes exactly these six core screens:

Meeting Room Dashboard

Room Detail View

Booking Insight Panel

Priority Override Request Screen

Admin Governance Panel

Analytics & Utilization Dashboard

Verify that each screen contains the correct functional elements.

If any elements are missing, automatically add them.

Examples:

Dashboard must include
Room cards
Status indicators (Free / Busy)
Filters (capacity, equipment, location, status)

Room Detail must include
Daily timeline schedule
Meeting blocks
Room metadata

Insight Panel must include
Meeting title
Organizer
Participants
Time range
Override request button

Admin Panel must include
Booking policy configuration sections

Analytics Dashboard must include
Utilization metrics
Peak hour heatmap
Override request frequency

Remove any UI elements that fall outside the MVP scope.

Step 2 — Enforce Correct Navigation Flow

Ensure the navigation hierarchy follows this structure.

Sidebar Navigation:

Dashboard
Rooms
Overrides
Analytics
Admin Settings

User flow must support:

Dashboard → Room Detail
Room Detail → Booking Insight Panel
Insight Panel → Override Request Screen
Admin Settings → Governance Panel
Analytics → Utilization Dashboard

Ensure all screens follow the same layout structure.

Top navigation bar
Left sidebar navigation
Main content workspace
Right contextual details panel

Step 3 — Normalize Component System

Convert repeated UI patterns into reusable components.

Create components for:

Room Card
Meeting Timeline Block
Booking Insight Panel
Override Request Modal
Analytics Chart Card
Policy Configuration Card

Ensure consistent:

Spacing grid
Padding
Typography hierarchy
Icon placement

Use card-based layouts similar to Microsoft 365 admin dashboards.

Step 4 — Convert to Microsoft Teams Dark Mode

Transform the entire UI into a Microsoft Teams–inspired dark theme.

Use design characteristics similar to Teams desktop interface.

Color system:

Background: deep neutral dark grey
Primary panels: slightly lighter grey surfaces
Sidebar: darker contrast panel
Accent color: Microsoft Teams purple

Status indicators:

Green for available rooms
Orange/red for occupied rooms

Cards should use:

Soft shadows
Subtle borders
Rounded corners

Typography:

Clear hierarchy similar to Microsoft 365 UI.

Primary headings bold
Secondary information muted

Icons should resemble Microsoft Fluent UI style.

Step 5 — Improve Information Density

Optimize layouts for enterprise dashboards.

Ensure users can quickly scan information.

Apply these improvements:

Align room cards into consistent grid columns
Ensure timeline bars clearly represent meeting duration
Use colored indicators for room availability
Keep key metadata visible without opening panels

Avoid clutter.

Focus on quick decision-making visibility.

Step 6 — Ensure Enterprise Dashboard Layout

All screens should follow the same layout template.

Top navigation bar
Left sidebar navigation
Main content panel
Right contextual details panel

Analytics dashboard should resemble Microsoft Power BI dashboard layout.

Include:

Chart cards
Usage heatmaps
Metric summary tiles

Step 7 — Improve Interaction Clarity

Ensure actions are clearly visible.

Override workflow should follow this path:

Room Detail → Select Meeting → Insight Panel → Request Override → Override Request Form

Admin policies should use toggles, dropdowns, and numeric inputs.

Analytics charts should be grouped by theme.

Step 8 — Apply Microsoft Design Language

Align the UI with Microsoft design principles.

Use Fluent UI design patterns.

Characteristics:

Subtle surfaces
Consistent spacing
Minimal gradients
Clear hierarchy

The interface should resemble:

Microsoft Teams admin dashboard
Microsoft 365 admin center
Power BI analytics dashboards

Step 9 — Final Layout Cleanup

Perform final UI refinement.

Ensure:

Consistent spacing grid
Aligned components
Balanced layout density
Readable typography scale

Ensure the design feels like a modern enterprise resource control dashboard.

Output

Produce an improved UI design that:

Strictly follows the Phase 1 MVP requirements
Uses reusable component structures
Implements Microsoft Teams–inspired dark theme
Maintains clear enterprise dashboard layout patterns.