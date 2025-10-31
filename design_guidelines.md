# Design Guidelines: Sistema de Gestão de Loteamentos SaaS

## Design Approach

**Selected Approach:** Design System (Material Design) with Modern SaaS References

**Justification:** This is a data-intensive, multi-portal enterprise application requiring:
- Consistency across three distinct user experiences (Admin, Loteadora, Cliente)
- Complex data visualization (tables, reports, dashboards)
- Financial clarity for payment tracking and billing management
- Professional credibility for B2B enterprise software

**References:**
- **Material Design 3:** Foundation for component structure and interaction patterns
- **Linear:** Clean, modern dashboard aesthetics and navigation patterns
- **Stripe Dashboard:** Financial data presentation and clarity
- **Notion:** Data-heavy interface organization

**Key Design Principles:**
1. **Data Clarity First:** Information hierarchy prioritizes scannability and quick comprehension
2. **Portal Differentiation:** Each portal has distinct visual weight while maintaining system consistency
3. **Progressive Disclosure:** Complex features revealed progressively to avoid overwhelming users
4. **Trust & Professionalism:** Financial software requires confident, authoritative design

## Typography System

**Font Stack:**
- **Primary:** Inter (via Google Fonts CDN) - excellent for UI, tables, and data
- **Numeric/Financial:** JetBrains Mono (via Google Fonts CDN) - for currency values, IDs, and financial data

**Type Scale:**

**Headings:**
- H1: text-4xl font-bold (Portal titles, main dashboard headers)
- H2: text-3xl font-semibold (Section headers, module titles)
- H3: text-2xl font-semibold (Card headers, subsection titles)
- H4: text-xl font-medium (Table headers, form section titles)
- H5: text-lg font-medium (List headers, small section titles)

**Body Text:**
- Large body: text-base (Primary content, descriptions)
- Default body: text-sm (Table cells, form labels, general UI)
- Small text: text-xs (Captions, helper text, metadata)

**Financial Data:**
- Currency values: text-lg font-mono font-semibold
- Account balances: text-2xl font-mono font-bold
- Table numbers: text-sm font-mono

**Interactive Elements:**
- Buttons: text-sm font-medium
- Navigation: text-sm font-medium
- Tabs: text-sm font-semibold

## Layout System

**Tailwind Spacing Units:** Use consistent scale of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (within components): p-2, p-4, gap-2
- Component spacing: p-6, p-8, gap-6
- Section spacing: p-12, p-16, py-20
- Major layout divisions: p-24

**Grid System:**
- **Admin Dashboard:** 12-column grid for complex data layouts
- **Forms:** 2-column responsive (lg:grid-cols-2, base single column)
- **Card Grids:** 3-column for lotes/properties (lg:grid-cols-3 md:grid-cols-2)
- **Tables:** Full-width with fixed header and horizontal scroll

**Container Strategy:**
- Portal shells: Full viewport height with sidebar (min-h-screen)
- Main content: max-w-7xl mx-auto px-6
- Narrow forms/reading: max-w-2xl mx-auto
- Wide dashboards: w-full with px-8

**Portal Layouts:**

**1. Admin SaaS Portal:**
- Persistent left sidebar (w-64) with navigation
- Top bar with search, notifications, user profile
- Main content area with breadcrumbs
- Dashboard cards in 3-column grid
- Full-width data tables with filters

**2. Loteadora Portal:**
- Collapsible sidebar (w-64, collapsible to icon-only)
- Top navigation with empresa selector, quick actions
- Multi-tab content areas for different modules
- Split views for lote management (map/grid + detail panel)
- Wizard-style flows for contract creation

**3. Cliente Portal:**
- Simplified top navigation (horizontal)
- Hero section with account summary card
- 2-column layout (payment history + lote info)
- Card-based information architecture
- Prominent CTA for payment actions

## Component Library

### Navigation

**Admin Sidebar:**
- Vertical navigation with icons (Heroicons)
- Grouped sections (Dashboard, Loteadoras, Relatórios, Configurações)
- Active state with visual indicator
- Expandable subsections with chevron indicators

**Loteadora Sidebar:**
- Multi-level navigation with icons
- Module sections (Empreendimentos, Lotes, Vendas, Contratos, Cobranças)
- Badge indicators for pending items
- Collapsible to icon-only mode

**Cliente Navigation:**
- Horizontal navigation bar
- Logo, Meu Lote, Pagamentos, Meus Dados, Suporte
- Sticky on scroll

**Breadcrumbs:**
- All admin and loteadora pages
- Small text with chevron separators
- Last item non-interactive

### Data Display

**Tables:**
- Striped rows for scannability
- Sticky header on scroll
- Sortable columns with arrow indicators
- Row actions menu (three-dot icon)
- Pagination at bottom
- Empty states with illustration and CTA
- Filters in collapsible panel above table

**Dashboard Cards:**
- Rounded corners (rounded-lg)
- Shadow elevation (shadow-md)
- Icon + metric + change indicator layout
- Sparkline micro-charts for trends (use chart library)
- Spacing: p-6 internally

**Property/Lote Cards:**
- Image thumbnail at top (aspect-video)
- Status badge (Disponível, Reservado, Vendido)
- Key specs in 2-column grid
- Price in prominent financial typography
- Action button at bottom

**Financial Widgets:**
- Account balance card: Large number with trend
- Payment status indicators: Color-coded badges
- Invoice list: Compact table with download actions
- Receivables chart: Area chart showing projections

### Forms

**Form Layout:**
- 2-column grid on desktop (grid-cols-2 gap-6)
- Full-width fields for long text/addresses
- Grouped sections with dividers
- Helper text below fields (text-xs)
- Inline validation with icons

**Input Fields:**
- Labels above fields (text-sm font-medium)
- Consistent height (h-10)
- Focus ring with offset
- Error states with message below
- Required indicator (asterisk)

**Form Sections:**
- Clear section headers (H4)
- Divider lines between major sections
- Background differentiation for complex forms

**File Uploads:**
- Drag-and-drop zone
- File list with remove action
- Upload progress indicators

### Buttons & Actions

**Primary Actions:**
- Solid buttons with medium font-weight
- Standard: px-6 py-2
- Large (CTA): px-8 py-3
- Small: px-4 py-1.5

**Secondary Actions:**
- Outlined buttons
- Same sizing as primary

**Tertiary/Text:**
- Text-only with hover underline
- Icon + text combinations

**Icon Buttons:**
- Circular (rounded-full)
- Square with rounded corners for toolbars
- Consistent size (w-10 h-10)

### Modals & Overlays

**Dialogs:**
- Centered modal with backdrop blur
- Max-width constraints (max-w-2xl)
- Header with title + close button
- Content with padding p-6
- Footer with action buttons aligned right

**Slide-overs:**
- Right-side panel (w-96 or w-1/3)
- For detail views and quick edits
- Close button + optional back action

**Toasts:**
- Top-right positioning
- Auto-dismiss after 5 seconds
- Success/Error/Warning states with icons
- Action button optional

### Status Indicators

**Badges:**
- Small rounded pills (rounded-full px-3 py-1 text-xs)
- Status-based variants (success, warning, error, info)
- Used for: payment status, lote availability, user roles

**Progress Indicators:**
- Stepped progress for multi-step forms
- Linear progress for uploads/processing
- Circular for loading states

**Tooltips:**
- Appear on hover for icons and truncated text
- Small, concise text
- Arrow pointing to trigger element

### Specialized Components

**Lote Map Viewer:**
- Interactive SVG map of empreendimento
- Clickable lote polygons
- Color-coded by status
- Zoom/pan controls
- Detail panel slides in on selection

**Payment Timeline:**
- Vertical timeline showing payment history
- Paid/pending/overdue states
- Download boleto action per installment

**Contract Viewer:**
- PDF preview with zoom controls
- Download and print actions
- Signature status indicator
- Version history if applicable

**Billing Module:**
- Calendar view of payment due dates
- Bulk action toolbar
- Filter by status/customer
- Export functionality

**Email Automation:**
- Template builder with preview
- Schedule selector
- Recipient list management
- Send/test controls

## Images

**No hero images** are appropriate for this enterprise application. All three portals are utility-focused dashboards.

**Where to Use Images:**
- **Lote Cards:** Property photos (aspect-video, object-cover)
- **Empreendimento Headers:** Development master plan or aerial photo
- **Empty States:** Illustrations (not photos) for empty tables/sections
- **User Avatars:** Profile photos in navigation and tables

**Image Specifications:**
- Lote thumbnails: 16:9 aspect ratio, rounded-lg
- Avatar images: Circular (rounded-full), consistent sizes (w-10 h-10 for small, w-20 h-20 for profiles)
- Empty state illustrations: Use library like unDraw or Humaaans, centered with max-w-sm

## Accessibility

- All interactive elements keyboard navigable (tab order logical)
- ARIA labels for icon-only buttons
- Form inputs associated with labels
- Error messages announced to screen readers
- Sufficient contrast ratios throughout
- Focus visible on all interactive elements
- Table headers properly marked
- Skip navigation links on all portals

## Animation & Motion

**Minimal Animation Philosophy** - Use only for:
- Page transitions: Subtle fade-in (200ms)
- Sidebar collapse/expand: Smooth width transition (300ms)
- Modal appearance: Fade + slight scale (200ms)
- Dropdown menus: Slide down (150ms)

**Avoid:**
- Scroll-triggered animations
- Decorative motion
- Loading spinners longer than 2 seconds (show skeleton instead)