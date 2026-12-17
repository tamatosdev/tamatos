// Navigation types, defaults and helpers with no Sanity import, so client components (Header) can use them
// without pulling the Sanity client into the browser bundle.

export type MegaMenuItem = {
  label: string
  subtext?: string
  href: string
  openInNewTab?: boolean
  icon?: { url?: string; alt?: string }
}

export type MegaMenuCategory = {
  label: string
  hoverColor: string
  href?: string
  items: MegaMenuItem[]
}

export type MegaMenu = {
  categories: MegaMenuCategory[]
}

export type NavItem = {
  label: string
  href?: string
  menuType?: 'link' | 'megaMenu'
  hasMegaMenu?: boolean
  megaMenuCategories?: MegaMenuCategory[]
  megaMenu?: MegaMenu
}

export type SiteNavigation = {
  items?: NavItem[]
  contactButton?: { label?: string; href?: string }
}

export const defaultSiteNavigation: SiteNavigation = {
  items: [
    { label: 'Works', href: '/work', menuType: 'link' },
    {
      label: 'Services',
      // No /services index page yet — open via mega menu / category pages
      menuType: 'megaMenu',
      megaMenuCategories: [
        {
          label: 'Development',
          hoverColor: '#FC7031',
          href: '/services/development',
          items: [
            {
              label: 'Web Development',
              subtext: 'Fast, scalable websites',
              href: '/services/development',
            },
            {
              label: 'MVP Development',
              subtext: 'Launch products quickly',
              href: '/services/development',
            },
            {
              label: 'Mobile App Development',
              subtext: 'Native & cross-platform apps',
              href: '/services/development',
            },
            {
              label: 'Webflow Development',
              subtext: 'No-code meets custom build',
              href: '/services/development',
            },
            {
              label: 'Landing Pages',
              subtext: 'Pages built to convert',
              href: '/services/development',
            },
            {
              label: 'Team Extension',
              subtext: 'Scale your dev capacity',
              href: '/services/development',
            },
          ],
        },
        {
          label: 'Digital',
          hoverColor: '#9DF560',
          href: '/services/digital',
          items: [
            // Same order and names as the home page "What We Do" Digital list.
            {
              label: 'Social Media Marketing',
              subtext: 'Grow your social presence',
              href: '/services/digital',
            },
            {
              label: 'Search Engine Optimization',
              subtext: 'Boost search visibility',
              href: '/services/digital',
            },
            {
              label: 'Influencer Marketing',
              subtext: 'Connect with trusted voices',
              href: '/services/digital',
            },
            {
              label: 'Email & WhatsApp Automation',
              subtext: 'Automate customer communication',
              href: '/services/digital',
            },
            {
              label: 'Content Creation & Strategy',
              subtext: 'Content that drives results',
              href: '/services/digital',
            },
            {
              label: 'Analytics & Growth Optimization',
              subtext: 'Turn data into growth',
              href: '/services/digital',
            },
          ],
        },
        {
          label: 'Design',
          hoverColor: '#03E4AC',
          href: '/services/design',
          items: [
            {
              label: 'Website UX/UI Design',
              subtext: 'Make your brand stand out online',
              href: '/services/design',
            },
            {
              label: 'Mobile App Design',
              subtext: 'Craft engaging user experiences',
              href: '/services/design',
            },
            {
              label: 'Branding Strategy',
              subtext: 'Define a clear brand direction',
              href: '/services/design',
            },
            {
              label: 'Brand Identity',
              subtext: 'Build a visual identity',
              href: '/services/design',
            },
            {
              label: 'Print & Marketing Collateral',
              subtext: 'Create impactful marketing materials',
              href: '/services/design',
            },
            {
              label: 'Pitch Deck Design',
              subtext: 'Present your ideas with impact',
              href: '/services/design',
            },
          ],
        },
      ],
    },
    { label: 'About', href: '/about', menuType: 'link' },
    { label: 'Blog', href: '/blog', menuType: 'link' },
  ],
  contactButton: {
    label: 'Contact Us',
    href: '/contact',
  },
}

export function normalizeHexColor(color?: string, fallback = '#9DF560') {
  if (!color?.trim()) return fallback
  return color.startsWith('#') ? color : `#${color}`
}

export function getMegaMenuFromNavItem(item: NavItem): MegaMenu | undefined {
  const categories = item.megaMenuCategories ?? item.megaMenu?.categories
  if (!categories?.length) return undefined
  return { categories }
}

export function navItemHasMegaMenu(item: NavItem) {
  return item.menuType === 'megaMenu' || item.hasMegaMenu === true
}
