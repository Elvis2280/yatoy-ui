# YaToy Design System

> **Theme:** Light  
> **Visual direction:** Calm productivity, clear hierarchy, quiet surfaces, focused indigo accents

YaToy uses an airy, near-white interface with restrained indigo accents and soft slate neutrals.

The visual language should feel reliable and organized without becoming overly corporate. YaToy handles work schedules, worked hours, salary estimates, transportation costs, approvals, and organization management, so information clarity takes priority over decoration.

Indigo is structural rather than ornamental. It identifies primary actions, active navigation, selected states, progress, and important interactive elements.

Semantic colors are reserved for meaning:

- Green represents approved, completed, or positive states.
- Amber represents pending actions, warnings, or overtime.
- Red represents errors, rejected requests, or destructive actions.
- Cyan represents informational data such as breaks or secondary chart metrics.

Default cards remain quiet and lightly outlined. Shadows are used sparingly for floating or elevated UI.

---

## Colors

### Brand

| Token                    | Value     | Usage                                               |
| ------------------------ | --------- | --------------------------------------------------- |
| `--yatoy-primary`        | `#6366F1` | Primary actions, selected states, active navigation |
| `--yatoy-primary-hover`  | `#4F46E5` | Primary button hover                                |
| `--yatoy-primary-active` | `#4338CA` | Pressed / active state                              |
| `--yatoy-primary-light`  | `#818CF8` | Secondary accent and charts                         |
| `--yatoy-primary-subtle` | `#EEF2FF` | Selected backgrounds and subtle highlights          |
| `--yatoy-primary-muted`  | `#C7D2FE` | Borders, inactive charts, decorative accents        |
| `--yatoy-primary-dark`   | `#312E81` | High-contrast branded sections                      |

### Surfaces

| Token                      | Value     | Usage                                     |
| -------------------------- | --------- | ----------------------------------------- |
| `--yatoy-background`       | `#F8FAFC` | Main application background               |
| `--yatoy-surface`          | `#FFFFFF` | Cards, dialogs, inputs                    |
| `--yatoy-surface-subtle`   | `#F1F5F9` | Secondary panels and table headers        |
| `--yatoy-surface-hover`    | `#F8FAFC` | Hover state for rows and cards            |
| `--yatoy-surface-selected` | `#EEF2FF` | Selected rows, calendar dates, navigation |

### Text

| Token                    | Value     | Usage                              |
| ------------------------ | --------- | ---------------------------------- |
| `--yatoy-text-primary`   | `#0F172A` | Headings and primary body text     |
| `--yatoy-text-secondary` | `#475569` | Secondary information              |
| `--yatoy-text-muted`     | `#64748B` | Captions, metadata, placeholders   |
| `--yatoy-text-disabled`  | `#94A3B8` | Disabled UI                        |
| `--yatoy-text-inverse`   | `#FFFFFF` | Text over primary or dark surfaces |

### Borders

| Token                    | Value     | Usage                          |
| ------------------------ | --------- | ------------------------------ |
| `--yatoy-border`         | `#E2E8F0` | Default card and input borders |
| `--yatoy-border-strong`  | `#CBD5E1` | Strong separators              |
| `--yatoy-border-primary` | `#C7D2FE` | Selected and branded borders   |

### Semantic colors

| Token                    | Value     | Usage                         |
| ------------------------ | --------- | ----------------------------- |
| `--yatoy-success`        | `#22C55E` | Approved, completed, positive |
| `--yatoy-success-subtle` | `#F0FDF4` | Success background            |
| `--yatoy-warning`        | `#F59E0B` | Pending, overtime, warning    |
| `--yatoy-warning-subtle` | `#FFFBEB` | Warning background            |
| `--yatoy-danger`         | `#EF4444` | Error, rejected, destructive  |
| `--yatoy-danger-subtle`  | `#FEF2F2` | Error background              |
| `--yatoy-info`           | `#06B6D4` | Breaks, secondary information |
| `--yatoy-info-subtle`    | `#ECFEFF` | Informational background      |

---

## Chart Palette

Charts should use a restrained palette and should prioritize readability over visual variety.

| Metric              | Color     |
| ------------------- | --------- |
| Worked hours        | `#6366F1` |
| Expected hours      | `#94A3B8` |
| Overtime            | `#F59E0B` |
| Break time          | `#06B6D4` |
| Salary              | `#22C55E` |
| Transportation cost | `#818CF8` |

Do not use semantic colors purely for decoration.

For example, salary values should normally use the primary text color rather than green. Green should indicate that something is approved, completed, positive, or above a meaningful threshold.

---

## Typography

YaToy should use modern, highly readable typography suitable for dashboards and dense application interfaces.

Use:

```css
font-family: Inter, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif;
```

### Typography scale

| Role       | Size / line-height / tracking | Weight |
| ---------- | ----------------------------- | ------ |
| eyebrow    | `12px / 1.4 / 0.04em`         | 600    |
| caption    | `13px / 1.5 / 0`              | 400    |
| body-sm    | `14px / 1.5 / -0.01em`        | 400    |
| body       | `16px / 1.5 / -0.01em`        | 400    |
| body-lg    | `18px / 1.5 / -0.015em`       | 400    |
| subheading | `20px / 1.35 / -0.02em`       | 600    |
| heading-sm | `24px / 1.3 / -0.025em`       | 600    |
| heading    | `32px / 1.2 / -0.03em`        | 700    |
| heading-lg | `40px / 1.15 / -0.035em`      | 700    |
| display    | `48px / 1.1 / -0.04em`        | 700    |

Large display typography should be used sparingly.

YaToy is primarily an application rather than a marketing website, so most screens should stay between `14px` and `32px`.

---

## Layout

The desktop content rail should have a maximum width of:

```text
1280px
```

Standard page padding:

```text
Desktop: 32px
Tablet: 24px
Mobile: 16px
```

Use an `8px` spacing system.

Typical spacing values:

```text
4px
8px
12px
16px
24px
32px
40px
48px
64px
80px
```

### Section rhythm

Major dashboard sections:

```text
32–48px
```

Card internal padding:

```text
20–24px
```

Tightly related controls:

```text
8–12px
```

Form fields:

```text
16–20px
```

---

## Shape

YaToy uses slightly rounded geometry to feel friendly without becoming playful.

| Element        | Radius  |
| -------------- | ------- |
| Small controls | `6px`   |
| Buttons        | `8px`   |
| Inputs         | `8px`   |
| Cards          | `12px`  |
| Dialogs        | `16px`  |
| Badges         | `999px` |
| Avatars        | `999px` |

Primary actions should not use exaggerated pill shapes.

Pills are reserved for:

- statuses
- filters
- compact tags
- segmented controls
- avatars

---

## Elevation

Most YaToy surfaces should use borders rather than shadows.

| Token                | Value                                | Usage                         |
| -------------------- | ------------------------------------ | ----------------------------- |
| `--yatoy-shadow-xs`  | `0 1px 2px rgba(15, 23, 42, 0.04)`   | Inputs and subtle elevation   |
| `--yatoy-shadow-sm`  | `0 1px 3px rgba(15, 23, 42, 0.08)`   | Dropdowns and elevated cards  |
| `--yatoy-shadow-md`  | `0 4px 12px rgba(15, 23, 42, 0.08)`  | Popovers                      |
| `--yatoy-shadow-lg`  | `0 12px 32px rgba(15, 23, 42, 0.12)` | Dialogs and floating overlays |
| `--yatoy-focus-ring` | `0 0 0 3px rgba(99, 102, 241, 0.20)` | Focus state                   |

Dashboard cards should not use strong shadows by default.

Prefer:

```text
white surface + subtle border
```

over:

```text
white surface + large shadow
```

---

# Components

## Primary Button

Use for the most important action in a view.

Examples:

- Clock in
- Save schedule
- Submit correction
- Invite member
- Create organization

Style:

```text
Background: #6366F1
Hover:      #4F46E5
Active:     #4338CA
Text:       #FFFFFF
Radius:     8px
Height:     40px
Padding:    0 16px
Font:       14px / 600
```

Never use a gradient for primary controls.

---

## Secondary Button

Use when an action is important but secondary to the main action.

```text
Background: #FFFFFF
Border:     #E2E8F0
Text:       #334155
Radius:     8px
```

Hover:

```text
Background: #F8FAFC
Border:     #CBD5E1
```

---

## Ghost Button

Use for low-emphasis actions.

```text
Background: transparent
Text:       #475569
```

Hover:

```text
Background: #F1F5F9
Text:       #0F172A
```

---

## Destructive Button

Only for destructive actions.

Examples:

- Delete organization
- Remove worker
- Delete record

```text
Background: #EF4444
Text:       #FFFFFF
```

Do not use red for ordinary cancellation actions.

---

## Cards

Default dashboard cards should remain visually quiet.

```text
Background: #FFFFFF
Border:     1px solid #E2E8F0
Radius:     12px
Padding:    24px
Shadow:     none
```

Hoverable cards may use:

```text
Border: #CBD5E1
Shadow: --yatoy-shadow-xs
```

Avoid using colored card backgrounds for normal content.

Use subtle semantic backgrounds only when the card itself represents a status or warning.

---

## Inputs

```text
Height:       40px
Background:   #FFFFFF
Border:       #CBD5E1
Radius:       8px
Text:         #0F172A
Placeholder:  #94A3B8
```

Focus:

```text
Border: #6366F1
Ring:   --yatoy-focus-ring
```

Error:

```text
Border: #EF4444
Ring: rgba(239, 68, 68, 0.15)
```

---

## Status Badges

Badges communicate state and should use subtle backgrounds rather than fully saturated fills.

### Approved

```text
Background: #F0FDF4
Text:       #15803D
```

### Pending

```text
Background: #FFFBEB
Text:       #B45309
```

### Rejected

```text
Background: #FEF2F2
Text:       #DC2626
```

### Informational

```text
Background: #ECFEFF
Text:       #0E7490
```

### Neutral

```text
Background: #F1F5F9
Text:       #475569
```

---

## Navigation

The main application navigation should use neutral backgrounds.

Inactive:

```text
Text: #64748B
```

Hover:

```text
Background: #F1F5F9
Text: #0F172A
```

Active:

```text
Background: #EEF2FF
Text: #4F46E5
```

Use the primary indigo sparingly so the active state remains obvious.

---

## Calendar

The calendar is one of YaToy's primary interaction surfaces.

### Today

```text
Border: #6366F1
```

### Selected day

```text
Background: #6366F1
Text: #FFFFFF
```

### Scheduled work day

Use a small indigo indicator:

```text
#6366F1
```

### Completed work day

Use a success indicator:

```text
#22C55E
```

### Missing or problematic record

Use:

```text
#F59E0B
```

or, when an actual error exists:

```text
#EF4444
```

Do not fill entire calendar cells with strong colors unless selected.

---

## Work Time Display

Worked time is one of the most important pieces of information in YaToy.

Primary time values can use:

```text
24–32px
600–700 weight
#0F172A
```

Supporting labels use:

```text
13–14px
#64748B
```

Example:

```text
142h 30m
Worked this month
```

The value itself should remain neutral.

Indigo can be used for associated progress indicators.

---

## Salary Display

Salary should be treated as important information, not as a semantic success state.

Example:

```text
¥238,500
Estimated salary
```

Value:

```text
#0F172A
28–32px
700
```

Label:

```text
#64748B
14px
```

Do not color salary green by default.

---

## Progress Bars

Default progress:

```text
Track: #E2E8F0
Fill:  #6366F1
```

Success completion may use green only when completion itself is meaningful.

Example:

```text
Expected monthly hours: 160h
Worked: 142h
```

should use indigo rather than green.

---

## Tables

Tables should remain compact and easy to scan.

Header:

```text
Background: #F8FAFC
Text: #64748B
Font: 12–13px / 600
```

Rows:

```text
Background: #FFFFFF
Border-bottom: #E2E8F0
```

Hover:

```text
Background: #F8FAFC
```

Selected:

```text
Background: #EEF2FF
```

Avoid excessive vertical borders.

---

## Dialogs and Popovers

Dialogs:

```text
Background: #FFFFFF
Radius: 16px
Shadow: --yatoy-shadow-lg
Border: #E2E8F0
```

Popovers and dropdowns:

```text
Radius: 8–12px
Shadow: --yatoy-shadow-md
```

---

# Design Rules

## Do

- Use YaToy Indigo for primary actions and selected states.
- Keep the majority of the UI neutral.
- Use white cards against the soft slate application background.
- Use borders before shadows to define dashboard surfaces.
- Use semantic colors only when they communicate meaning.
- Keep dashboard information highly scannable.
- Use generous whitespace between unrelated groups.
- Use compact spacing inside related controls.
- Keep important numeric information visually prominent.
- Use subtle indigo backgrounds for selected and active states.
- Maintain consistent `8px` control radii and `12px` card radii.
- Make work status recognizable without requiring users to read every label.

---

## Avoid

- Purple or indigo backgrounds across large portions of the dashboard.
- Gradient buttons.
- Gradient cards.
- Excessive shadows.
- Glassmorphism.
- Fully saturated colored cards.
- Using green for salary simply because it represents money.
- Using red for normal cancellation actions.
- Pill-shaped primary buttons.
- Excessively rounded cards.
- Coloring every chart metric with highly saturated colors.
- Using semantic colors decoratively.
- Body text below `13px`.
- Large marketing-style typography inside normal application screens.
- More than one primary CTA competing inside the same visual group.

---

# Visual Hierarchy

A typical YaToy dashboard should roughly follow this hierarchy:

```text
Page background
#F8FAFC

────────────────────────────────────────

September
Overview of your work this month

┌────────────────────┐
│ Worked             │
│                    │
│ 142h 30m           │
│                    │
│ █████████████░░░   │
│ 89% of target      │
└────────────────────┘

┌────────────────────┐
│ Estimated salary   │
│                    │
│ ¥238,500           │
│                    │
│ + ¥8,400 transport │
└────────────────────┘

┌────────────────────┐
│ Next shift         │
│                    │
│ Sep 8              │
│ 09:00 → 18:00      │
└────────────────────┘
```

Cards remain neutral.

Indigo identifies interaction and progress rather than becoming the background of every important element.

---

# YaToy Design Principles

### 1. Calm

The interface should reduce cognitive load.

Users should immediately understand:

- when they worked
- how many hours they worked
- what they are expected to work
- how much they are expected to earn
- whether anything needs attention

### 2. Meaningful color

Color communicates state rather than decoration.

### 3. Information first

Time, dates, salary, status, and schedules are more important than visual decoration.

### 4. Quiet surfaces

Most cards, tables, inputs, and containers should remain neutral.

### 5. One clear action

Every screen or section should make its primary next action obvious.

### 6. Consistency

The same visual language should apply to workers, managers, organizations, schedules, corrections, and reports.

### 7. Friendly professionalism

YaToy should feel approachable enough for an individual worker while remaining professional enough for an organization or manager to use every day.
