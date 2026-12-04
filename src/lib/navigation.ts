import { sanityClient } from '@/sanity/lib/client'
import { siteNavigationQuery } from '@/sanity/queries/navigation'
import { isLivePath, serviceCategoryPath, sortByServiceCategoryOrder } from '@/lib/routes'
import {
  defaultSiteNavigation,
  navItemHasMegaMenu,
  type NavItem,
  type SiteNavigation,
} from '@/lib/navigationShared'

export * from '@/lib/navigationShared'

/** Fill missing mega-menu category hrefs and remap dead item links to live category pages. */
function withSafeNavigationLinks(items: NavItem[]): NavItem[] {
  const defaultServices = defaultSiteNavigation.items?.find(
    (item) => item.label === 'Services' && navItemHasMegaMenu(item)
  )
  const defaultCategories =
    defaultServices?.megaMenuCategories ?? defaultServices?.megaMenu?.categories ?? []

  const hrefByLabel = new Map(
    defaultCategories
      .filter((category) => category.label && category.href)
      .map((category) => [category.label.toLowerCase(), category.href!])
  )

  return items
    .map((item) => {
      const categories = item.megaMenuCategories ?? item.megaMenu?.categories

      if (categories?.length) {
        const patched = sortByServiceCategoryOrder(
          categories.map((category) => {
            const categoryHref =
              category.href && isLivePath(category.href)
                ? category.href
                : hrefByLabel.get(category.label.toLowerCase()) ??
                  serviceCategoryPath(category.label)

            return {
              ...category,
              href: categoryHref,
              items: (category.items ?? []).map((menuItem) => ({
                ...menuItem,
                href: isLivePath(menuItem.href) ? menuItem.href : categoryHref,
              })),
            }
          }),
          (category) => category.label
        )

        const next: NavItem = {
          ...item,
          // Drop dead /services index until that page exists
          href: item.href && isLivePath(item.href) ? item.href : undefined,
        }

        if (item.megaMenuCategories) {
          return { ...next, megaMenuCategories: patched }
        }

        return {
          ...next,
          megaMenu: item.megaMenu
            ? { ...item.megaMenu, categories: patched }
            : { categories: patched },
        }
      }

      // Plain links: keep only live routes
      if (item.href && !isLivePath(item.href)) {
        return null
      }

      return item
    })
    .filter((item): item is NavItem => item != null)
}

export async function getSiteNavigation(): Promise<SiteNavigation> {
  try {
    const data = await sanityClient.fetch<SiteNavigation | null>(siteNavigationQuery)
    if (!data?.items?.length) return defaultSiteNavigation
    return {
      items: withSafeNavigationLinks(data.items),
      contactButton: data.contactButton ?? defaultSiteNavigation.contactButton,
    }
  } catch (error) {
    console.error('Failed to fetch site navigation:', error)
    return defaultSiteNavigation
  }
}
