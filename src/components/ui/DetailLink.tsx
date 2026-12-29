import { Link, useLocation, type LinkProps } from 'react-router'

// Opening a detail adds one history entry. Browsing inside it replaces that entry.
export function DetailLink(props: LinkProps) {
  const { pathname, state } = useLocation()
  const home = pathname === '/'
  return <Link {...props} replace={!home} state={home ? { fromHome: true } : state} />
}
