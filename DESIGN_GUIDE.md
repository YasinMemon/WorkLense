# 🎨 Worklense Design & Brand Guide

## Brand Identity

### Logo & Name

```
✨ Worklense
```

- Sparkle emoji (✨) represents transformation and magic
- Lowercase "worklense" conveys approachability
- Can be used with or without emoji depending on context

### Tagline

```
"Smart Report in Seconds"
```

- Emphasizes speed (solves real problem)
- Modern, confident tone
- Appeals to Gen Z efficiency values

### Mission Statement

```
Transform your casual work notes into professional reports
that make you look like you're crushing it at work.
```

---

## 🎨 Color Palette

### Primary Gradient

```
from-purple-600 via-blue-600 to-cyan-600
#9333ea → #2563eb → #06b6d4
```

- **Purple**: Creative, modern, energetic
- **Blue**: Professional, trustworthy, corporate-friendly
- **Cyan**: Fresh, cutting-edge, Gen Z appeal
- **Usage**: Headlines, main CTAs, brand identity

### Secondary Colors

```
Slate: #f8fafc (light), #0f172a (dark)
```

- **Usage**: Backgrounds, text, neutral elements

### Status Colors

```
Success (Green): #10b981
Error (Red): #ef4444
Warning (Amber): #f59e0b
Info (Blue): #3b82f6
```

### Dark Mode

- Backgrounds: slate-900, slate-950
- Text: slate-100, slate-300 for contrast
- Preserves color scheme but adapted for eye comfort

---

## 🖼️ Typography System

### Headlines

```
font-family: Geist (default sans-serif)
font-weight: 900 (font-black)
letter-spacing: normal
line-height: tight
```

### Body Text

```
font-family: Geist (default sans-serif)
font-weight: 400-500 (regular-medium)
letter-spacing: normal
line-height: relaxed
```

### Code

```
font-family: Geist Mono
font-weight: 400
```

### Scale

- **H1**: text-5xl md:text-6xl (Headlines)
- **H2**: text-3xl (Section titles)
- **H3**: text-xl (Subsections)
- **Body**: text-base (Regular text)
- **Small**: text-sm (Labels, hints)

---

## 🎭 Emoji Usage Guide

### Brand Identity

- ✨ Worklense brand mark
- 🚀 Launch/speed contexts
- ❤️ Sentiment/care

### Input Phase

- 📝 Writing/input indicator
- 😎 Casual, confident tone

### Processing

- (Animated spinner) Loading state

### Output Phase

- 🎉 Success/celebration
- 📋 Copy action
- ⬇️ Download action

### General

- 🌟 Highlights/achievements
- 📊 Analytics/data
- 🔒 Security
- ✅ Success/done

**Guidelines:**

- Use sparingly (1-2 per section)
- For visual interest, not clutter
- Ensure accessibility with text labels
- Consistent placement

---

## 📐 Spacing System

### Padding

```
p-4: 16px (inputs, small sections)
p-6: 24px (standard sections)
p-8: 32px (large sections, main containers)
```

### Margins

```
mb-2: 8px (tight spacing)
mb-3: 12px (small gap)
mb-4: 16px (standard gap)
mb-6: 24px (large gap)
mb-8: 32px (section spacing)
```

### Gaps (Flexbox)

```
gap-2: 8px (tight)
gap-3: 12px (standard)
gap-4: 16px (comfortable)
gap-6: 24px (spacious)
```

---

## 🎨 Component Styling

### Cards/Containers

```
rounded-2xl (rounded-3xl on mobile for visual interest)
shadow-lg / shadow-xl
border border-slate-200 (light mode) / border-slate-700 (dark)
bg-white (light) / bg-slate-900 (dark)
p-6 md:p-8
```

### Buttons

```
Default:
- rounded-lg
- font-bold
- px-6 py-3
- transition-all
- shadow-md hover:shadow-lg

Primary (CTA):
- bg-gradient-to-r from-purple-600 to-blue-600
- hover:from-purple-700 hover:to-blue-700
- hover:scale-105
- text-white

Secondary:
- bg-blue-600 hover:bg-blue-700
- text-white
- shadow-lg
```

### Text Areas/Inputs

```
border-2 border-slate-200 dark:border-slate-700
rounded-xl
p-4
font-medium
focus:border-purple-500
focus:ring-2 focus:ring-purple-200
transition-all
dark:bg-slate-800 dark:text-white
```

### Badge/Label

```
inline-block
px-4 py-2
bg-gradient-to-r from-purple-100 to-blue-100
dark:from-purple-900/30 dark:to-blue-900/30
rounded-full
text-sm font-semibold
text-purple-700 dark:text-purple-300
```

---

## ✨ Animations

### Slide Up (Report Appears)

```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

- Duration: 0.3s
- Timing: ease-out
- Applied to report section

### Gradient Shift (Optional)

```css
@keyframes gradientShift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
```

- Duration: 3s
- Timing: ease infinite
- Used for animated backgrounds

### Glow Effect (Optional)

```css
@keyframes glow {
  0%,
  100% {
    box-shadow: 0 0 5px rgba(168, 85, 247, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(168, 85, 247, 0.8);
  }
}
```

- Duration: 2s
- Timing: ease-in-out infinite

### Button Hover

```
transition: all 0.2s ease
scale: 1 → 1.05 (on hover)
shadow: md → lg (on hover)
```

---

## 🎯 Layout System

### Container

```
max-w-3xl mx-auto (keeps content readable)
py-8 px-4 (responsive padding)
```

### Grid/Flex

```
Flex: gap-3 (buttons), flex-col sm:flex-row (responsive)
Grid: Not used (simple layouts)
```

### Responsive Breakpoints

```
Mobile: < 768px (md:)
Tablet: 768px - 1024px
Desktop: > 1024px
```

### Mobile First

```
Base styles: Mobile (small screens)
md: Tablet/Desktop adjustments
lg: Large desktop adjustments
```

---

## 🎨 Dark Mode

### Implementation

```css
dark:bg-slate-900 (background)
dark:text-white (text)
dark:border-slate-700 (borders)
dark:from-purple-900/30 (dark gradients)
```

### Colors (Dark Mode)

- Background: slate-900, slate-950
- Text: white, slate-100, slate-300
- Borders: slate-700, slate-800
- Gradients: Lighter versions with opacity

### User Preference

```javascript
System preference (prefers-color-scheme: dark)
Automatic detection
Smooth transitions
```

---

## 📱 Responsive Design

### Mobile (320px - 640px)

- Single column layout
- Full-width buttons
- Large padding
- Text: text-base
- Headings: text-3xl

### Tablet (641px - 1024px)

- Wider containers
- Side-by-side elements where possible
- Text: text-base
- Headings: text-5xl

### Desktop (1024px+)

- Full-width optimization
- Max width containers (3xl)
- Text: text-lg
- Headings: text-6xl

---

## ♿ Accessibility

### Color Contrast

- Text: WCAG AA (4.5:1 minimum)
- Large text: WCAG AA (3:1 minimum)
- Verified in light and dark modes

### Focus States

```
focus:border-purple-500
focus:ring-2 focus:ring-purple-200
Visible outline for keyboard navigation
```

### ARIA Labels

```
aria-label for icon buttons
aria-live for dynamic content
aria-disabled for disabled states
```

### Keyboard Navigation

- Tab through all interactive elements
- Enter/Space to activate buttons
- Logical tab order

### Text Alternatives

- Icons paired with text
- Descriptive alt text
- Emoji explained with text

---

## 🎬 Interaction Patterns

### Button Hover States

```
Scale: 1 → 1.05
Shadow: md → xl
Color: base → lighter
Duration: 0.2s ease
```

### Loading States

```
Button disabled (opacity reduced)
Spinner animation
Text: "Cooking up your report..."
Cursor: not-allowed
```

### Success States

```
Green background (implied, see output)
Celebration emoji (🎉)
Encouraging message
Smooth slide-up animation
```

### Error States

```
Red left border
Red background (red-50 dark mode)
Error message in bold
Clear, non-technical language
```

---

## 📊 Visual Hierarchy

### Primary (Highest)

- Main heading: "Smart Report in Seconds"
- Generate button
- Report output

### Secondary

- Input label: "What's the tea?"
- Description text
- Export buttons

### Tertiary

- Character counter
- Small labels
- Helper text

### Visual Weight

- Size: Large headings are important
- Color: Bright colors draw attention
- Position: Center/top is prominent
- Animation: Moving elements stand out

---

## 🎯 Gen Z Design Principles

✨ **Modern**: Gradients, rounded corners, smooth animations  
💜 **Colorful**: Purple-blue-cyan palette feels contemporary  
😎 **Relatable**: Casual language, emoji, humor  
⚡ **Fast**: Emphasizes speed and efficiency  
🔒 **Trustworthy**: Professional output, clean design  
📱 **Mobile**: Works perfectly on phones  
🌙 **Dark Mode**: Default for eye comfort

---

## 🎨 Brand Application Examples

### Website Header

```
[✨ Worklense] | "Smart Report in Seconds"
Gradient background | Centered layout
```

### Social Media

```
Profile: ✨ Worklense - Smart Reports
Bio: "Turn your work into professional reports in seconds"
```

### Emails

```
Header: ✨ Worklense
Gradient accent bar
Professional but friendly tone
```

### Documentation

```
Titles: Large, gradient text
Code blocks: Slate background
Links: Purple/Blue
```

---

## 🚀 Using This Brand Guide

1. **Consistency**: Always use colors, fonts, emoji as specified
2. **Spacing**: Follow the spacing system exactly
3. **Tone**: Match the Gen Z-friendly, professional voice
4. **Dark Mode**: Test all designs in both light and dark
5. **Responsive**: Always check mobile, tablet, desktop
6. **Accessibility**: Maintain contrast ratios and keyboard nav

---

## 📝 Quick Design Decisions

| Decision       | What We Do                                        |
| -------------- | ------------------------------------------------- |
| New Colors     | Use gradient (purple→blue→cyan)                   |
| New Typography | Use Geist at appropriate scales                   |
| New Components | Keep rounded-2xl, add proper shadows              |
| New Animations | Keep slideUp for reports, smooth for interactions |
| Responsive     | Mobile first, test all breakpoints                |
| Dark Mode      | Auto-detect, maintain readability                 |

---

## 🎉 Brand Voice & Tone

### Do Say

- "Smart Report in Seconds"
- "Crush your work"
- "No cap" (in copy)
- "What's the tea?" (in prompts)
- Conversational, friendly
- Use emojis strategically

### Don't Say

- "Legacy" systems
- Boring corporate speak
- Excessive professional jargon
- Overly formal tone
- Generic tech language

---

**Your Worklense brand is modern, professional, and unmistakably Gen Z. Use it with pride!** ✨

_Stop writing reports. Start doing real work._
