# Streamify Frontend Design System

## 1. Purpose

This document defines the UI/UX standards for the Streamify frontend.

Every developer must follow this design system when creating or modifying frontend pages.

The goal is to make the entire application look like it was built by one team.

---

# 2. Design Philosophy

Streamify uses a:

- Modern
- Dark
- Minimal
- Professional
- Video-focused

visual style.

Do not create a completely different visual style for individual pages.

---

# 3. Color Palette

## Primary

Purple:

#8B5CF6

Used for:

- Primary buttons
- Active navigation
- Important actions
- Brand elements
- Focus states

## Primary Hover

#7C3AED

## Background

#09090B

Used for the main application background.

## Surface

#18181B

Used for:

- Cards
- Inputs
- Panels
- Navigation elements

## Elevated Surface

#27272A

Used for:

- Hover states
- Secondary buttons
- Elevated components

## Main Text

#FAFAFA

## Secondary Text

#A1A1AA

## Border

#27272A

## Success

#22C55E

## Error

#EF4444

---

# 4. Typography

Use the same font throughout the application.

Do not introduce another font for individual pages.

Recommended hierarchy:

Heading:
32px / Bold

Section Heading:
24px / Semibold

Subheading:
20px / Semibold

Body:
16px / Regular

Small:
14px / Regular

Extra Small:
12px / Regular

---

# 5. Border Radius

Use:

Small:
6px

Medium:
10px

Large:
16px

Video thumbnails:
12px

Buttons:
8px

---

# 6. Spacing

Use a consistent spacing scale:

4px
8px
12px
16px
24px
32px
48px
64px

Avoid random spacing values unless there is a good reason.

---

# 7. Shared Components

Before creating a new component, check whether an existing component can be reused.

Current shared components:

components/
├── ui/
│   ├── Button.tsx
│   └── Input.tsx
│
├── layout/
│   ├── Navbar.tsx
│   └── Sidebar.tsx
│
└── video/
    └── VideoCard.tsx

More shared components will be added as the project grows.

---

# 8. Important Rule

DO NOT create duplicate components.

For example, if VideoCard.tsx already exists:

DO NOT create:

SearchVideoCard.tsx

BrowseVideoCard.tsx

HomeVideoCard.tsx

Instead, improve VideoCard.tsx or add props/variants.

---

# 9. Navbar

All main application pages should use the existing Streamify Navbar.

Do not create a separate Navbar for individual pages.

---

# 10. Sidebar

All main application pages should use the existing Streamify Sidebar.

Do not create a different sidebar for individual pages.

---

# 11. Buttons

Use the existing Button component.

Example:

<Button>
  Upload Video
</Button>

Available variants:

- primary
- secondary
- ghost
- danger

Do not create custom button styles unless discussed with the frontend integration owner.

---

# 12. Inputs

Use the existing Input component.

Example:

<Input
  label="Search"
  placeholder="Search videos..."
/>

Do not create a completely different input style.

---

# 13. Video Cards

Use VideoCard.tsx wherever videos are displayed.

Example:

<VideoCard
  title="Java Tutorial"
  creator="Streamify Academy"
  views="1.2M"
  duration="12:30"
  thumbnail="/image.jpg"
/>

---

# 14. Responsive Design

Every page must work on:

- Desktop
- Tablet
- Mobile

Do not design only for a desktop screen.

---

# 15. AI Usage

AI tools are allowed and encouraged.

However, AI-generated code MUST follow this design system.

Before asking AI to generate a page, provide it with:

- This DESIGN_SYSTEM.md
- Existing component structure
- Existing reusable components
- The specific page requirement

AI must not create a new design system.

---

# 16. AI Prompt

Use this prompt when generating UI:

You are working on the Streamify frontend.

Follow the existing Streamify Design System strictly.

Do not create a new visual style.

Use the existing:
- Navbar
- Sidebar
- Button
- Input
- VideoCard
- Shared UI components

Colors:

Primary: #8B5CF6
Primary Hover: #7C3AED
Background: #09090B
Surface: #18181B
Elevated Surface: #27272A
Main Text: #FAFAFA
Secondary Text: #A1A1AA
Border: #27272A
Success: #22C55E
Error: #EF4444

Requirements:

- Dark modern interface
- Minimal design
- Consistent spacing
- Consistent typography
- Rounded components
- Responsive design
- Reuse existing components
- Do not introduce another UI library
- Do not modify global CSS unnecessarily
- Do not create duplicate components

Task:

[DESCRIBE THE PAGE HERE]

---

# 17. Before Creating a New Component

Ask:

1. Does this component already exist?
2. Can an existing component be reused?
3. Can the existing component accept a new prop/variant?
4. Does this component need to be global or is it page-specific?

Only create a new shared component when necessary.

---

# 18. Design System Preview

The complete visual reference is available at:

/design-system

Run the frontend and open:

http://localhost:3000/design-system

Use this page to visually check components before creating new UI.

---

# 19. Pull Request Requirements

Before creating a Pull Request:

- Test the page locally
- Check desktop layout
- Check mobile layout
- Reuse existing components
- Remove unnecessary duplicate code
- Make sure no secrets are committed
- Make sure the page follows this design system

---

# 20. Golden Rule

If two pages perform different functions but look like they belong to two different applications, the implementation is not following the Streamify Design System.

All pages should feel like one application.