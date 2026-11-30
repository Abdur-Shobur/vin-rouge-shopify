# Vin Rouge redesign — merchant setup

After deploying the theme, complete these Admin steps so Theme Editor content matches the prototype.

## 1. Metafields (product)

Create under **Settings → Custom data → Products**:

| Namespace & key | Type | Use |
|---|---|---|
| `custom.display_title` | Single line text | Short title on cards / PDP (e.g. “Autumn Walk”) |
| `custom.subtitle` | Single line text | Line under title (e.g. “Printable wall art · Original acrylic”) |

SEO titles can stay long; the storefront uses these metafields when present.

## 2. Collections

Ensure these handles exist (or update homepage section pickers to match yours):

- `art-prints`
- `hosting`
- `guides`
- `gifts` (or gifts under $50)

## 3. Navigation

**Online Store → Navigation**

1. Rebuild **main-menu** with nested links for Art prints and Hosting & wine mega menus.
2. Create menu **collection-chips** with links: Art prints, Hosting & wine, Guides, Gifts under $50, Shop all.  
   Assign it on the collection template section **VR Collection header**.

## 4. Theme Editor checklist

1. **Header** — logo, menu, mega feature image blocks  
2. **Homepage** — VR Hero image + featured product, category tile images, founder photo, bundle background, product rows  
3. **Footer** — Shop / Help / About menus  
4. **Colors / Typography** — already set toward wine `#6B1E2C` + linen `#F7F1EA`; Fraunces/Figtree load via Google Fonts in `theme.liquid`

## 5. Digital vs physical PDP copy

Section **VR Product reassure** auto-detects non-shipping products as digital. Override per template with “Force digital / physical” if needed. Tag products `digital` as a fallback.
