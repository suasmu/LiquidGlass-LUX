// Astryx 0.7.35 documented UI entries (MIT, Meta). Generated from package docs.
export interface AstryxEntry { name: string; category: string; description: string }
export const astryxCatalog: AstryxEntry[] = [
 {
  "name": "AlertDialog",
  "category": "Overlay",
  "description": "AlertDialog asks the user to confirm a destructive or irreversible action before it happens. Use it for things like deleting content, revoking access, or discarding unsaved changes.\\n\\nIt implements the WAI-ARIA APG [Alert Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/): `role=\"alertdialog\"`, a title linked by `aria-labelledby`, a consequence description linked by `aria-describedby`, focus moved into the dialog on open and returned to the trigger on close, and no dismissal by clicking outside. Escape cancels.\\n\\nAlertDialog passes its requested width through to Dialog, which clamps the surface to the container and dynamic viewport with token gutters. Generic Dialog footers should wrap, but Dialog does not own action semantics or order; consumer composition controls that. AlertDialog owns its confirmation semantics: above 640px, actions render horizontally and may move onto another row; at 640px and below, the destructive action appears above Cancel and both buttons fill the footer width. Button labels retain their standard single-line behavior. The breakpoint follows available width, not pointer or hover capability. The body scrolls when block space is constrained.\\n\\nOn a touch screen the two actions are tracked as one group under a finger or a pen, the way iOS tracks the actions of an alert: the action under the finger highlights as soon as it is touched, the highlight follows the finger from one action to the other, and lifting the finger runs the action under it. Lifting it off both actions runs nothing. A mouse, the keyboard and assistive technology keep the click of each button.\\n\\nUnder a finger, on a phone or tablet, the alert also appears and leaves the way an iOS alert does: it scales down slightly into place while it and the dimming fade in, on the entrance timing of the theme, and it fades out with the dimming when it closes, on the exit timing of the theme. While it appears a touch does nothing (keys and assistive technology still act). While it leaves nothing reaches it: a touch, a click, a key or an assistive-technology activation does nothing, and a toast it raised stays live. With reduced motion it only cross-fades. With a mouse it keeps the theme entrance and closes at once.\\n\\nFor cases where you want to show an alert without managing open state, use the `useImperativeAlertDialog` hook: call `alert.show(options)` and render `alert.element` in your tree."
 },
 {
  "name": "AppShell",
  "category": "Layout",
  "description": "AppShell is the page shell for an application. It provides slots for top navigation, side navigation, banners, and main content. Use it as the root wrapper for every page. It handles responsive mobile navigation and skip-to-content automatically. Configure side nav collapse on SideNav with its collapsible prop."
 },
 {
  "name": "AspectRatio",
  "category": "Layout",
  "description": "Maintains a fixed width-to-height ratio for its children as its container resizes. Use it for media containers like videos, images, thumbnails, or any content that needs consistent proportions. It takes its width from the container and derives its height from the ratio, so it needs an ancestor with a definite width."
 },
 {
  "name": "Avatar",
  "category": "Content",
  "description": "Avatar represents a person or team with a profile photo, initials, or a default icon. Use it in comment headers, contact lists, chat messages, user cards, and anywhere you need to identify someone visually."
 },
 {
  "name": "AvatarGroup",
  "category": "Content",
  "description": "AvatarGroup displays multiple avatars in an overlapping row with an optional overflow indicator. Uses a compositional API: pass Avatar children directly so each avatar can carry its own props (status dots, click handlers, etc.)."
 },
 {
  "name": "AvatarGroupOverflow",
  "category": "Content",
  "description": "AvatarGroupOverflow appears at the end of an AvatarGroup to summarize people who are not shown individually. Use it when a group is sliced to a small number of visible avatars but the hidden count still matters."
 },
 {
  "name": "AvatarStatusDot",
  "category": "Feedback & Status",
  "description": ""
 },
 {
  "name": "Badge",
  "category": "Feedback & Status",
  "description": "Badge highlights a status or category at a glance. Use it sparingly: only when a value represents a distinct state (Active, Failed) or a grouping tag (Engineering, Design). Most metadata (dates, durations, counts, descriptions) should be plain description text, not badges."
 },
 {
  "name": "Banner",
  "category": "Feedback & Status",
  "description": "Banner shows a persistent message at the top of a page or section. Use it for form errors, system updates, maintenance notices, or success confirmations that the user needs to see until they act on it."
 },
 {
  "name": "BaseTypeahead",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "Blockquote",
  "category": "Content",
  "description": "A quotation block with a rule on its inline-start edge and secondary text color. Use to highlight quoted content, testimonials, or excerpts. The rule and padding are logical, so they move to the right edge in right-to-left locales."
 },
 {
  "name": "BottomSheet",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "BottomSheetSwitcher",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "BreadcrumbItem",
  "category": "Navigation",
  "description": "BreadcrumbItem represents one destination, action, current location, or sibling-menu trigger inside a Breadcrumbs trail."
 },
 {
  "name": "Breadcrumbs",
  "category": "Navigation",
  "description": "Breadcrumbs show a trail of links from the root to the current page. Use them at the top of detail pages, settings panels, or anywhere the user needs to see where they are and navigate back up."
 },
 {
  "name": "Button",
  "category": "Action",
  "description": "Button triggers an action when clicked. Use it for form submissions, confirmations, navigation, or any interaction that needs a clear call to action."
 },
 {
  "name": "ButtonGroup",
  "category": "Action",
  "description": "ButtonGroup joins related actions into a single connected control. Use it when multiple buttons represent related choices or operations that belong together visually, like copy/cut/paste, or undo/redo."
 },
 {
  "name": "Calendar",
  "category": "Form Controls",
  "description": "Calendar lets the user pick a date or date range from a month grid. Use it in booking flows, scheduling UIs, date filters, or anywhere the user needs to see surrounding dates for context."
 },
 {
  "name": "Card",
  "category": "Container",
  "description": "Card is a bordered container for discrete, self-contained items: things you could reorder, remove, or interact with independently. It is flat by default; raise it with elevation. Cards are NOT the default layout tool. Most content groups don't need a container at all; spacing and alignment create visual grouping naturally. Only reach for a Card when items need clear interaction boundaries or visual comparison in a grid."
 },
 {
  "name": "Carousel",
  "category": "Container",
  "description": "Carousel scrolls a row of items horizontally when they overflow the available width. Use it for card grids, image galleries, product lists, or any set of items that should be browsable without taking up the full page."
 },
 {
  "name": "Center",
  "category": "Layout",
  "description": "Center aligns content to the middle of its container. Use it for empty states, loading screens, login forms, or any content that should sit in the center of the available space."
 },
 {
  "name": "Chat",
  "category": "Chat",
  "description": "Chat is a family of composable primitives for building AI and human chat experiences. Combine ChatLayout, ChatMessageList, ChatMessage, bubbles, system messages, tool calls, tokenized text, and ChatComposer to assemble complete conversations without reimplementing sender-aware layout, density, scrolling, or composer behavior."
 },
 {
  "name": "ChatComposer",
  "category": "Chat",
  "description": "ChatComposer is the message-entry shell for a chat surface. It coordinates a controlled or uncontrolled draft, provides a default token-capable input and send/stop action, and arranges optional drawer, header, footer, and status content. Custom inputs and send controls can join the same value, submission, disabled, stop, and focus contract through useChatComposerContext()."
 },
 {
  "name": "ChatComposerDrawer",
  "category": "Chat",
  "description": "Use ChatComposerDrawer in the ChatComposer drawer slot for supplementary content such as attachments, context chips, or previews. Provide count only when people should be able to collapse that content."
 },
 {
  "name": "ChatComposerInput",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatComposerTokenElement",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatDictationButton",
  "category": "Chat",
  "description": "ChatDictationButton is a toggle button that starts and stops voice dictation inside a chat composer. It pairs with useChatDictation to show a microphone icon when idle and animated frequency bars when listening. Place it in the sendActions slot of ChatComposer."
 },
 {
  "name": "ChatLayout",
  "category": "Chat",
  "description": "ChatLayout is the layout shell for full-page chat interfaces. It renders messages in normal page flow and docks the composer to the bottom with a frosted glass blur layer. Set the density prop to control spacing; it defaults to balanced. Use it to wrap ChatMessageList and ChatComposer for a complete chat experience with built-in auto-scroll and a scroll-to-bottom button."
 },
 {
  "name": "ChatLayoutScrollButton",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatMessage",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatMessageBubble",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatMessageList",
  "category": "Chat",
  "description": ""
 },
 {
  "name": "ChatMessageMetadata",
  "category": "Chat",
  "description": "Place ChatMessageMetadata below a message or in the last ChatMessageBubble metadata slot to show a timestamp, footer content, and optional delivery status. Non-rendering scalar slots (booleans and empty strings) create no separator; numeric zero remains visible. Composite React content remains caller-owned."
 },
 {
  "name": "ChatSendButton",
  "category": "Chat",
  "description": "Use ChatSendButton as ChatComposer’s send control when the action should switch between sending and stopping. Inside ChatComposer it reads readiness, streaming state, and action callbacks from context; standalone usage supplies those values explicitly."
 },
 {
  "name": "ChatSystemMessage",
  "category": "Chat",
  "description": "Use ChatSystemMessage for concise, non-sender content inside a chat transcript. Choose the default variant for factual status notices and the divider variant for date or section breaks. Long default content wraps within the available width. It carries no live role: inside a ChatMessageList, the log announces new notices. The divider branch includes a labelled separator."
 },
 {
  "name": "ChatTokenizedText",
  "category": "Chat",
  "description": "Use ChatTokenizedText inside a chat message when stored plain text contains serialized token values that should be projected as inline badges or caller-rendered token content. Unmatched text is preserved exactly and empty token values are ignored so rendering always finishes."
 },
 {
  "name": "ChatToolCalls",
  "category": "Chat",
  "description": "ChatToolCalls displays tool or function call invocations from an LLM response. Pass an array of calls and the component handles the rest: a single call renders inline, while multiple calls collapse into a summary with the latest call visible at the surface. Use it anywhere an AI agent shows what actions it took."
 },
 {
  "name": "CheckboxInput",
  "category": "Form Controls",
  "description": "CheckboxInput toggles a single on/off value. Use it for settings like \"Enable notifications\", terms acceptance, or opt-in choices. For multiple checkboxes in a group, use CheckboxList instead."
 },
 {
  "name": "CheckboxList",
  "category": "Form Controls",
  "description": "CheckboxList shows a small group of checkboxes so users can turn several options on or off at once. Place it in settings pages, filter panels, or forms where every choice should be visible without scrolling. For a single standalone checkbox (like \"I agree to the terms\"), use CheckboxInput instead. If only one option can be picked, use RadioList. If the list is long enough to need searching or scrolling, use MultiSelector instead."
 },
 {
  "name": "CheckboxListItem",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "Citation",
  "category": "Content",
  "description": "Citations display inline references to external sources. Use them to attribute information within AI-generated responses, articles, or anywhere provenance and source links are needed."
 },
 {
  "name": "ClickableCard",
  "category": "Container",
  "description": "An interactive card for navigation or action targets. Nested interactive elements work independently."
 },
 {
  "name": "Code",
  "category": "Content",
  "description": "Code marks short inline references such as function names, variables, file paths, and command-line flags. Use CodeBlock for standalone or multi-line snippets."
 },
 {
  "name": "CodeBlock",
  "category": "Content",
  "description": "CodeBlock renders syntax-highlighted code with line numbers, a copy button, and optional collapsible sections. Use CodeBlock for multi-line snippets like source files, terminal commands, and configuration examples. Use Code for inline references to function names, variables, or CLI flags within body text."
 },
 {
  "name": "CodeDiff",
  "category": "Content",
  "description": "One file per CodeDiff: a header (path, Added/Deleted/Renamed token, +/− counts, endContent, optional disclosure) over its hunks in unified or split view. Input: one source, {before, after} texts (null for an added or deleted side) or one file's unified diff {patch}, each with optional path/oldPath; splitUnifiedDiff(text) splits a whole git diff into sources with change kind and +/− counts. Every code and diff-marking colour in the hunk area comes from the CodeBlock syntax-theme slots. renderLineAnnotation adds a row under a line (review comments); onLineNumberClick makes line numbers buttons. Every changed line carries a hidden \"Added\"/\"Removed\" label. The hunk area stays left-to-right in RTL. A change too large to compare, and a file with more than 2,000 other changed lines, start folded. No virtualization: window or collapse very large files."
 },
 {
  "name": "Collapsible",
  "category": "Container",
  "description": "Collapsible hides and reveals content behind a trigger button. Use it in settings panels, FAQ pages, or detail views to keep the page scannable while letting users drill into sections they care about. Wrap multiple collapsibles in CollapsibleGroup for accordion behavior."
 },
 {
  "name": "CollapsibleGroup",
  "category": "Utility",
  "description": ""
 },
 {
  "name": "CommandPalette",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "CommandPaletteEmpty",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "CommandPaletteFooter",
  "category": "Overlay",
  "description": "CommandPalette renders CommandPaletteFooter automatically. Pass a CommandPaletteFooter to the footer slot only when replacing the default guidance."
 },
 {
  "name": "CommandPaletteGroup",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "CommandPaletteInput",
  "category": "Form Controls",
  "description": "Use CommandPaletteInput inside CommandPalette for a popup-backed command query, or as an independent search field when no result popup is present."
 },
 {
  "name": "CommandPaletteItem",
  "category": "Overlay",
  "description": "Use CommandPaletteItem for one non-interactive result row inside CommandPaletteList or CommandPaletteGroup. CommandPalette owns the composite keyboard model; standalone items expose only their explicit visual state and pointer activation."
 },
 {
  "name": "CommandPaletteList",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "CommentPin",
  "category": "Chat",
  "description": "Interactive anchor for comments over content or in margins. Pass every distinct participant, the total thread count, and the unread thread count; keep coordinates, clustering, collisions, thread state, which pins render, and opened UI in the host. Absolute coordinates map to the logical bottom-start corner. onClick opens the annotated area (popover, inline thread, side panel) and isHighlighted={area.isOpen} marks the pin; with usePopover also spread triggerProps and ref={triggerRef}; the pin keeps no state. Hide resolved threads by not rendering their pins, moving focus first if the removed pin has it."
 },
 {
  "name": "ComplexSelector",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "ContextMenu",
  "category": "Action",
  "description": "右键点击时在光标位置出现的上下文菜单。用于为特定元素或区域提供上下文操作，而不使 UI 杂乱。"
 },
 {
  "name": "ContextMenuItem",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "DateInput",
  "category": "Form Controls",
  "description": "DateInput lets the user type or pick a date from a calendar popover. Use it for scheduling, deadlines, booking dates, or any form field that needs a specific calendar date."
 },
 {
  "name": "DateRangeInput",
  "category": "Form Controls",
  "description": "DateRangeInput lets users select a start and end date from a dual-month calendar popover, or from a bottom sheet of scrolling months on a phone or a tablet. Use it for filtering data by time period, report generation, analytics dashboards, and booking flows."
 },
 {
  "name": "DateTimeInput",
  "category": "Form Controls",
  "description": "DateTimeInput combines date and time selection in one field. With presentation=\"adaptive-native\" (the default), mouse/trackpad devices use Astryx typed fields and popovers, while coarse-pointer devices use browser/OS date and time controls in the same two-segment field. presentation=\"native\" uses both native controls on every pointer; presentation=\"adaptive-bottom-sheet\" keeps Astryx's own surfaces — pointer fields on fine pointers and the coordinated Date/Time bottom sheet on coarse pointers; \"popover\" and \"bottom-sheet\" force one Astryx surface on every pointer. The closed segments stay side by side when at least 400px is available and wrap into full-width rows below 400px, independent of viewport width. Use it for scheduling, event creation, deadline setting, or any form field that needs a specific datetime."
 },
 {
  "name": "Dialog",
  "category": "Overlay",
  "description": "Dialog displays a modal overlay that blocks interaction with the page until the user responds. Use it for delete confirmations, edit forms, terms acceptance, or any decision that should not be skipped.\\n\\nFor cases where you want to show a dialog without managing open state, use the `useImperativeDialog` hook: call `dialog.show(content)` and render `dialog.element` in your tree."
 },
 {
  "name": "DialogHeader",
  "category": "Overlay",
  "description": "Use DialogHeader to give a dialog a labelled title area and optional close control."
 },
 {
  "name": "Divider",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "Drawer",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "DrawerHeader",
  "category": "Overlay",
  "description": "Compose DrawerHeader in the header slot of a Layout inside the Drawer, as DialogHeader is composed in Dialog, for a title row and, when you pass onOpenChange, a close button. The Layout keeps the header on the drawer inset instead of padding it twice. Drawer renders no close button of its own. Unlike DialogHeader it does not take focus on open (Drawer uses data-autofocus) and does not name the drawer (Drawer label does)."
 },
 {
  "name": "DropdownMenu",
  "category": "Action",
  "description": ""
 },
 {
  "name": "DropdownMenuCheckboxItem",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "DropdownMenuDivider",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "DropdownMenuGroup",
  "category": "Overlay",
  "description": "Use DropdownMenuGroup to give related compound-menu rows one visible and programmatic name. Use an untitled group only when a separate name would not help people understand the rows."
 },
 {
  "name": "DropdownMenuItem",
  "category": "Overlay",
  "description": "Use DropdownMenuItem inside DropdownMenu compound mode for one action or destination. Keep label, description, icon, and endContent non-interactive; controls belong in separate rows or the menu header/footer."
 },
 {
  "name": "DropdownMenuRadioGroup",
  "category": "Form Controls",
  "description": "Use DropdownMenuRadioGroup inside compound-mode DropdownMenu when several commands represent one mutually exclusive choice. Keep value in caller state, provide a concise accessible label, and render each choice as DropdownMenuRadioItem."
 },
 {
  "name": "DropdownMenuRadioItem",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "DropdownMenuSubMenu",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "EmptyState",
  "category": "Content",
  "description": "EmptyState shows a placeholder when a content area has no data. Use it for empty lists, zero search results, first-time setups, or cleared inboxes. Always include a title and a next step so the user is not stuck."
 },
 {
  "name": "Field",
  "category": "Form Controls",
  "description": "Field is a low-level wrapper for custom, native, or third-party controls that do not already provide field label, description, and status UI. Use it when you need the Field shell around a control you own; use styled Astryx inputs like TextInput, Typeahead, and Select directly when they already expose label, description, and validation props."
 },
 {
  "name": "FieldLabel",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "FieldStatus",
  "category": "Form Controls",
  "description": "FieldStatus renders validation feedback for fields and field-like controls. Use it directly for custom controls that need the same error, warning, or success presentation as Field."
 },
 {
  "name": "FileInput",
  "category": "Form Controls",
  "description": "FileInput provides file upload with optional drag-and-drop support. Use it for single or multiple file selection with built-in validation for file type, size, and count. Pair with validation status for upload feedback."
 },
 {
  "name": "FormLayout",
  "category": "Layout",
  "description": "A layout container that arranges form fields with consistent spacing and direction. FormLayout handles where fields go, not state or submission. Wrap it in a native <form> for that; <form> has no Astryx replacement, so it stays a plain element. Supports vertical (default), horizontal, and horizontal-labels directions, and can be nested to mix them."
 },
 {
  "name": "Grid",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "GridSpan",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "Heading",
  "category": "Content",
  "description": ""
 },
 {
  "name": "HoverCard",
  "category": "Overlay",
  "description": "HoverCard shows additional information when the user hovers or focuses a trigger element. Use it for profile cards, link summaries, or inline definitions where the user needs more context without navigating away."
 },
 {
  "name": "Icon",
  "category": "Content",
  "description": "Icons are small visual symbols that represent actions, objects, or concepts. They improve scannability and reinforce meaning alongside text. Supports both direct SVG components and built-in meanings that adapt to the active theme."
 },
 {
  "name": "IconButton",
  "category": "Action",
  "description": "A button that shows only an icon with no visible text. Use IconButton in toolbars, table rows, and compact UI where space is tight and the icon is universally understood."
 },
 {
  "name": "Indicator",
  "category": "Form Controls",
  "description": "Indicators are the componentized selection visuals shared by CheckboxInput, RadioList, and menu selection rows. They are decorative: the owning component keeps the input, role, accessible name, focus, and keyboard behavior, while the indicator turns state into a picture. That split is what makes them themeable: restyle one through its class targets, or replace the component outright."
 },
 {
  "name": "InfoTip",
  "category": "Feedback & Status",
  "description": "A small \"i\" button: hover and keyboard focus preview the help; a click, tap, Enter, or Space pins it open. Use next to labels, values, and metrics for permission notes, metric definitions, and field help. Pre-wired accessible trigger: real button, aria-label, Tab-reachable, tooltip on hover AND focus AND tap, Escape dismissal. Toggletip pattern: aria-expanded=\"true\" while pinned; the help is announced once when it pins. Host data-* attrs reach the button; name and disclosure attrs stay owned."
 },
 {
  "name": "InputGroup",
  "category": "Form Controls",
  "description": "InputGroup connects an input with prefix/suffix addons in a single visual unit. Use it for URL fields, currency inputs, search fields with action buttons, or any input that needs contextual decorations."
 },
 {
  "name": "InputGroupText",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "InternationalizationProvider",
  "category": "Utility",
  "description": "Wraps your app to set the active locale and (optionally) merge additional translation catalogs + per-locale overrides. Astryx components inside the subtree resolve their strings against this context. If no provider is present, components fall back to the shipped English defaults."
 },
 {
  "name": "Item",
  "category": "Table & List",
  "description": "A single, flexible item primitive that unifies the \"start content + label + description + end content\" pattern across Astryx. Use it wherever you need a structured row: dropdown menus, selectors, contact lists, notifications, file browsers, and activity feeds."
 },
 {
  "name": "Kbd",
  "category": "Content",
  "description": ""
 },
 {
  "name": "Layer",
  "category": "Utility",
  "description": "Layer utilities provide the app-level provider used by overlay systems. Use LayerProvider at the app root for toast/layer configuration; use higher-level Popover, HoverCard, or Tooltip APIs for most overlay UI. Rendered layer content, not the provider’s application subtree, uses theme body text defaults and exits ancestor surface/group membership. Establish intentional groups and complete required providers inside each layer. Every anchored layer keeps a gutter from each viewport edge — the spacing-4 step or the device safe-area inset, whichever is larger — and is capped to the viewport, never to the room beside its trigger: an explicit width renders at its size, flips when it does not fit beside the trigger, and slides into view when it fits on neither side. An app that floats a persistent bar over a viewport edge declares it once as inset on LayerProvider (blockStart, blockEnd, inlineStart, inlineEnd); each edge adds to that edge\\u2019s gutter for every anchored layer and moves the toast viewport by the same amount, and defaults to zero. The inset is app configuration, not a theme value."
 },
 {
  "name": "Layout",
  "category": "Layout",
  "description": "Layout is a general five-slot primitive for arranging header, start, content, end, and footer regions within a page or bounded container. AppShell owns the page shell and app-wide navigation behavior; use HStack or VStack for simple directional stacking."
 },
 {
  "name": "LayoutContent",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "LayoutFooter",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "LayoutHeader",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "LayoutPanel",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "Lightbox",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "Link",
  "category": "Action",
  "description": "A styled anchor for inline and standalone text navigation. Supports external links, underline variants, tooltips, and custom link components for router integration. Use it for navigating between pages or to external URLs."
 },
 {
  "name": "LinkProvider",
  "category": "Utility",
  "description": "Wraps your app to replace the default <a> tag with a framework-specific link component (e.g. Next.js Link) for client-side routing across all Astryx components."
 },
 {
  "name": "List",
  "category": "Table & List",
  "description": "A vertical collection of items with consistent spacing, dividers, and optional markers. Supports headers, icons, avatars, badges, and interactive items with click or link behavior. Use it to display ordered or unordered groups of related content."
 },
 {
  "name": "ListInput",
  "category": "Form Controls",
  "description": "ListInput edits a compact, ordered collection of records with consistent fields, built-in add and remove actions, and optional reordering. Standard Astryx controls rendered in its columns inherit the medium control size so inputs align with the Add, remove, reorder, and validation affordances; an explicit field size still takes precedence. Pointer activation measures Add before pointer-down blur or validation can change layout, then keeps it at that viewport position by adjusting available vertical scroll containers from nearest to outermost. The correction is interaction-scoped and rechecked for one animation frame without persistent scroll or resize observation. With an animatedLayout handle, an added record enters, a removed record collapses in place, and the records after it glide, on the same shared layout motion as List; without one the list changes at once. Motion never delays onChange, focus handoff, or the announcement. An add or a removal is announced once the value you pass back applies it: the added key is in value, or the removed key is gone. It then moves focus, unless the user has moved focus to another element in the document that holds the list since; inside a shadow root, a move between its own controls is not seen. Your value may order or replace the other records. Each change waits on its own record, so changes that you apply later, in any order, are each announced. A change you refuse is not announced and moves no focus. Use it for lists with fewer than seven records and up to three simple fields per record, such as guests, travelers, or tag options. Use a Table for larger collections and a card or step-based form when records need many, complex, or inconsistent fields."
 },
 {
  "name": "ListItem",
  "category": "Table & List",
  "description": ""
 },
 {
  "name": "Markdown",
  "category": "Content",
  "description": ""
 },
 {
  "name": "MediaTheme",
  "category": "Utility",
  "description": "Provides token overrides for content rendered on inverted surfaces: media overlays, scrims, toasts, and tooltips. The base behavior flips color-scheme so all light-dark() tokens resolve to the correct side. Only a small set of tokens need explicit overrides beyond that. Themes can further customize component appearance on media surfaces via onDark/onLight in defineTheme(), with both token overrides (e.g. \"--color-accent\": \"#90CAF9\") and component overrides (e.g. ghost buttons get a border on dark surfaces)."
 },
 {
  "name": "MetadataList",
  "category": "Table & List",
  "description": "MetadataList displays key-value pairs for object attributes like quality, condition, and status, in a structured layout. Use it for detail panels, settings summaries, and record information."
 },
 {
  "name": "MetadataListItem",
  "category": "Table & List",
  "description": ""
 },
 {
  "name": "MobileNav",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "MoreMenu",
  "category": "Action",
  "description": "MoreMenu is a three-dot button that opens a list of actions. Use it for secondary actions that don't need to be always visible, like in table rows, card headers, or toolbars. Host `data-*` attributes reach the trigger button; its accessible name, `id`, and menu disclosure attributes stay component-owned."
 },
 {
  "name": "MultiSelector",
  "category": "Form Controls",
  "description": "A checkbox dropdown for selecting multiple values from a list. Selected items can display as a count, labels, or badges. Use it for filtering or when presenting a finite set of options where multiple choices are needed."
 },
 {
  "name": "NavHeadingMenu",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "NavIcon",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "NumberInput",
  "category": "Form Controls",
  "description": "A form input for numeric values with built-in validation, min/max constraints, and step controls. Use NumberInput for quantities, measurements, percentages, and similar inputs."
 },
 {
  "name": "Outline",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "OverflowList",
  "category": "Table & List",
  "description": ""
 },
 {
  "name": "Overlay",
  "category": "Overlay",
  "description": "Overlay layers action or supporting content over media, cards, video, or other bounded surfaces with an optional scrim and reveal behavior. Host attributes and DOM handlers (id, data-*, aria-*) reach the root element."
 },
 {
  "name": "Pagination",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "Popover",
  "category": "Overlay",
  "description": "A click-triggered overlay anchored to a button or trigger element. Use it for secondary actions, inline confirmations, or supplementary information that does not warrant a full dialog. For hover previews use HoverCard, for brief helper text use Tooltip. Under a finger (a coarse primary pointer), it is presented like a native popover: it grows out of its trigger and shrinks back into it on the theme\\u2019s motion tokens; with reduced motion it cross-fades, opacity only, in 200 ms or less."
 },
 {
  "name": "PowerSearch",
  "category": "Form Controls",
  "description": "PowerSearch is a structured filter bar where each token represents a field, operator, and value. Use it for complex multi-dimensional filtering when users need to combine multiple search criteria. For simple single-field search, use a text input instead. Host `data-*` attributes, `data-testid` included, reach the primary control: the combobox input in the popover presentation and the trigger button in the sheet presentation. The exported `PowerSearchToken` and `PowerSearchFilterEditor`, which a `components.Token` or `components.Editor` override can render, pass them to the token and the editor root."
 },
 {
  "name": "ProgressBar",
  "category": "Feedback & Status",
  "description": ""
 },
 {
  "name": "RadioList",
  "category": "Form Controls",
  "description": "A group of options where only one can be selected at a time. All options are visible at once, making it easy to compare choices. Use it when users need to pick one option from a small set."
 },
 {
  "name": "RadioListItem",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "Resizable",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "ScrollableArea",
  "category": "Layout",
  "description": "Provides a native scroll viewport and a real observed content box. The viewport enters the tab order only while a requested logical axis is effectively scrollable, and containment applies only to effective axes."
 },
 {
  "name": "Section",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "SegmentedControl",
  "category": "Action",
  "description": ""
 },
 {
  "name": "SegmentedControlItem",
  "category": "Table & List",
  "description": ""
 },
 {
  "name": "SelectableCard",
  "category": "Container",
  "description": "A card that toggles between selected and unselected states with an accent border. For navigation use ClickableCard."
 },
 {
  "name": "SelectableCardGroup",
  "category": "Form Controls",
  "description": "Use it for a choice among a few rich options shown as cards: a plan, an appearance, a layout. One choice gives users the radio-group keyboard and the position they expect; use `multiple` when several cards can be on."
 },
 {
  "name": "Selector",
  "category": "Form Controls",
  "description": "A dropdown selector for choosing a single value from a list of options. Supports labels, validation, descriptions, and required/optional states. Use it in forms and settings when presenting a moderate number of options. Keyboard typeahead matches a native select: typing on the focused closed trigger selects the matching option directly, repeated presses cycle through options sharing a first letter, and spaces count as match characters (\"new y\" reaches \"New York\"). With the menu open, typing moves the highlight and Enter commits. With hasSearch, typing on the closed trigger opens the popup and seeds the search input."
 },
 {
  "name": "SelectorOption",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "SideNav",
  "category": "Navigation",
  "description": "A sidebar navigation component for organizing application pages with sections, nested items, and icons. Use SideNav as the primary navigation when an app has 5 or more destinations or requires hierarchical grouping."
 },
 {
  "name": "SideNavCollapseButton",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "SideNavHeading",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "SideNavItem",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "SideNavSection",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "Skeleton",
  "category": "Feedback & Status",
  "description": ""
 },
 {
  "name": "Slider",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "Spinner",
  "category": "Feedback & Status",
  "description": "An animated loading indicator for processes with unknown duration, such as data fetching or form submission. Supports visible labels, multiple sizes, and a dark background variant. For content with known dimensions, use Skeleton instead."
 },
 {
  "name": "Stack",
  "category": "Layout",
  "description": ""
 },
 {
  "name": "StatusDot",
  "category": "Feedback & Status",
  "description": ""
 },
 {
  "name": "Step",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "Stepper",
  "category": "Navigation",
  "description": "Steppers display progress through a sequence of logical and numbered steps. Use them for multi-step workflows like forms, onboarding flows, or checkout processes where users need to see their position and the steps ahead. Rendered as an ordered list (not a navigation landmark)."
 },
 {
  "name": "Switch",
  "category": "Form Controls",
  "description": "A toggle control for on/off states that take effect immediately. Supports labels, descriptions, loading states, and validation. Use it for settings or preferences that apply instantly. For changes requiring a form submission, use a checkbox instead. Under a finger it moves like the iOS switch on every touch screen: a press lifts the thumb, a drag across flips it, lifting the finger commits, and a tap toggles through the browser’s click. The thumb keeps its circle and size on every device, and under a coarse pointer the invisible hit area grows toward 44 × 44 px (no taller in a list row’s end slot). A tap on another control’s visible box inside the same container as this one goes to that control, unless that control holds this one or the browser does not hit-test it (one styled `pointer-events: none`, such as a disabled Link, one in an `inert` subtree, or one inside a shadow root that does not hold this control, or inside an iframe), and a tap in empty space where hit areas overlap goes to the nearest control inside the same container as this one. With reduced motion on, a change cross-fades on a touch screen and is immediate with a mouse."
 },
 {
  "name": "SyntaxTheme",
  "category": "Utility",
  "description": "Applies syntax highlighting colors to CodeBlock and any code component in the subtree. By default, code components use the theme-level syntax colors (set via defineTheme({ syntax: ... })), which derive from the palette (--color-text-accent for keywords, --color-text-green for strings, etc.). SyntaxTheme lets you override those per-region. The system uses 14 semantic tokens (keyword, string, comment, number, function, type, variable, operator, constant, tag, attribute, property, punctuation, background) validated against 11 community themes, plus 5 optional diff tokens (added, removed, diff-header, added-marker, removed-marker); an unset diff token keeps its default. Custom themes are created with defineSyntaxTheme() and can use [light, dark] tuples for automatic color-scheme adaptation. Built-in presets: oneDarkPro, dracula, monokai, nord, tokyoNight, catppuccinMocha, catppuccinLatte, tokyoNightLight, githubLight, githubDark, solarizedLight, oneLight, also grouped in the darkSyntaxPresets, lightSyntaxPresets and allSyntaxPresets arrays (import from @astryxdesign/core/theme/syntax). To apply a syntax theme without the provider, syntaxThemeStyle(theme) returns its CSS custom properties as a style object, and syntaxThemeToCSS(theme) returns them as CSS declarations with no selector."
 },
 {
  "name": "Tab",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TabList",
  "category": "Navigation",
  "description": "TabList provides tab-style navigation for organizing content into categorized sections. Use it to let users switch between related views without leaving the page. A strip narrower than its tabs scrolls horizontally and keeps the selected tab in view."
 },
 {
  "name": "TabMenu",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "Table",
  "category": "Table & List",
  "description": "Table displays structured data in rows and columns with consistent dimensionality. It supports rich cell content, sorting, selection, pagination, and column management through a composable plugin system. Use Table for data sets with uniform structure; for simpler or inconsistent data, consider a list or card layout instead."
 },
 {
  "name": "TableBody",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableCell",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableFooter",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableHeader",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableHeaderCell",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableRow",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TableSelectionToolbar",
  "category": "Navigation",
  "description": "Pass both outputs of useTableSelectionState to their matching consumers: selectionConfig to useTableSelection and selectionState to TableSelectionToolbar. An app that keeps its own selection, such as every row matching a query across server pages, passes its own config and state instead. Render product actions through startContent. Keep fixed or floating placement in the surrounding layout."
 },
 {
  "name": "Text",
  "category": "Content",
  "description": "Text renders styled body text and headings from the theme. Use Text with a semantic type for body copy, labels, and captions, and Heading for section titles that output the correct h1\\u2013h6 element."
 },
 {
  "name": "TextArea",
  "category": "Form Controls",
  "description": "TextArea is a multi-line text input for collecting longer-form content like comments, descriptions, or messages. Use it when the expected input spans multiple lines. For shorter, single-line values, use TextInput."
 },
 {
  "name": "TextInput",
  "category": "Form Controls",
  "description": "TextInput collects short-form text like names, emails, or search queries. Use it for single-line values where the expected input is brief. Pair it with validation status to guide users through required or formatted fields."
 },
 {
  "name": "Theme",
  "category": "Utility",
  "description": "Wraps subtree w/ specific Astryx theme. For static production themes, use `astryx theme build` + generated CSS + built theme object for first-paint/SSR performance. Use runtime `defineTheme()` for dynamic themes or prototyping. Token names always start with `--` (e.g. `--color-accent`, `--color-background-surface`)."
 },
 {
  "name": "Thumbnail",
  "category": "Content",
  "description": "Thumbnail displays a compact, square preview of an image attachment. It shows a pulsing skeleton while uploading, the image on success, and a placeholder icon when no source is set. Use it in chat composers, file upload lists, or anywhere you need a small image preview with optional remove and click actions."
 },
 {
  "name": "TimeInput",
  "category": "Form Controls",
  "description": "TimeInput 默认在粗指针设备上使用浏览器/操作系统的时间选择器，在精细指针设备上使用 Astryx 文本字段。它将时间转换为标准格式，并在文本字段界面支持方向键调整。适用于表单、排期流程和其他时间选择场景。"
 },
 {
  "name": "Timer",
  "category": "Content",
  "description": ""
 },
 {
  "name": "Timestamp",
  "category": "Content",
  "description": "Timestamp formats a date or time value into human-readable text. Use it to show when something was created, updated, or is scheduled; picking relative for recency, absolute for precision, or auto to let the component decide."
 },
 {
  "name": "Toast",
  "category": "Overlay",
  "description": "Toast shows a brief, non-blocking notification to confirm an action or present temporary information; show one with `const showToast = useToast()`, which needs no provider or mounted ToastViewport: inside LayerProvider (or a ToastViewport) it uses that viewport, and otherwise the first toast mounts a fallback viewport on document.body with a development warning. Use it for scenarios where the user needs feedback but not a decision, such as saving, deleting, or changing a status.\\n\\nFor production use, prefer the `useToast()` hook; it handles positioning, stacking, auto-dismiss, and deduplication via `ToastViewport`. Only the viewport announces a toast: a `Toast` rendered on its own, as in a preview, is not a live region and announces nothing. Toasts stay within viewport and safe-area gutters, wrap long message content, and enter, exit, or swipe-dismiss toward their configured top or bottom edge. The vertical swipe uses the same spatial model as placement motion: top Toasts leave upward and bottom Toasts leave downward. Swipe waits for dominant edge-directed intent before cancelling native touch movement and reports the existing manual dismissal reason. Pen is supported as direct-contact input; mouse drag is excluded to avoid conflicting with desktop text selection, where the visible close control remains available. Set `isAutoHide: false` explicitly when an action or message must remain available. Press F6 to move focus to the first control of the newest toast; Tab and Shift+Tab move focus back out, and a toast does not handle Escape. The auto-hide timer pauses while the pointer is over the toast, while focus is inside it, during a touch or pen gesture, and while the window is not focused. The `Toast` component renders the visual toast element inline and is useful for previews, documentation, and static showcases where the viewport lifecycle is not needed. Host `data-*` attributes on `Toast` reach the toast element; its role, live-region attributes, and theme attributes stay component-owned."
 },
 {
  "name": "ToggleButton",
  "category": "Action",
  "description": "ToggleButton switches between selected and unselected states to represent a persistent on/off choice. Use it standalone for binary actions like bold, mute, or favorite, or inside a ToggleButtonGroup for single-select or multi-select toolbar controls."
 },
 {
  "name": "ToggleButtonGroup",
  "category": "Action",
  "description": ""
 },
 {
  "name": "Token",
  "category": "Content",
  "description": "Token is a small, inline element for representing discrete pieces of associated data, like tags, categories, or selections. Use it to label content, show active filters, or represent removable items like selected recipients in a compose field."
 },
 {
  "name": "Tokenizer",
  "category": "Form Controls",
  "description": "Tokenizer is a multi-select input that lets users search, select, and manage multiple items displayed as removable chips. Use it when users need to build a set of selections from a searchable data source, like adding team members, applying tags, or choosing filters."
 },
 {
  "name": "Toolbar",
  "category": "Action",
  "description": ""
 },
 {
  "name": "Tooltip",
  "category": "Overlay",
  "description": ""
 },
 {
  "name": "TopNav",
  "category": "Navigation",
  "description": "TopNav is a horizontal navigation bar for product-level navigation in application headers. Use TopNav for 5 or fewer always-visible navigation items, or minimal navigation paired with search and controls. For complex navigation hierarchies, use a sidebar; to filter content, use tabs or filter buttons instead."
 },
 {
  "name": "TopNavHeading",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TopNavItem",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TopNavMegaMenu",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TopNavMegaMenuFeaturedCard",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TopNavMegaMenuItem",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TopNavMenu",
  "category": "Navigation",
  "description": ""
 },
 {
  "name": "TransferList",
  "category": "Form Controls",
  "description": "Use TransferList directly only in a deliberately custom ComplexSelector surface, such as table column settings with saved views, presets, or a custom footer; TransferListSelector covers the common field. TransferList commits each change to its controlled value at once, so keep a draft yourself when the surface needs Apply and Cancel."
 },
 {
  "name": "TransferListSelector",
  "category": "Form Controls",
  "description": "Use TransferListSelector by default for medium-to-large, inspectable sets where membership and selected order need explicit control. Immediate behavior commits each edit and renders no footer. Choose staged behavior when users must review a set of changes before Apply. Use TransferList directly only in a deliberately custom ComplexSelector surface, such as table column settings with saved views and a custom footer."
 },
 {
  "name": "TreeList",
  "category": "Table & List",
  "description": ""
 },
 {
  "name": "Typeahead",
  "category": "Form Controls",
  "description": "A searchable input for selecting a single item from a large or dynamic dataset. Results appear as the user types, with support for async data sources, debounced search, and custom item rendering. Use it when the option list is too large for a Selector dropdown."
 },
 {
  "name": "TypeaheadItem",
  "category": "Form Controls",
  "description": ""
 },
 {
  "name": "VisuallyHidden",
  "category": "Utility",
  "description": "Renders content in the accessibility tree while hiding it visually. Use for accessible names on icon-only controls and supplementary screen-reader context. To announce a change, call `useAnnounce`. Deliberately has no styling props; the whole point is to stay invisible. `xstyle` is still accepted and ignored, only so code written against 0.7.2 keeps compiling; a planned minor removes it."
 }
]
