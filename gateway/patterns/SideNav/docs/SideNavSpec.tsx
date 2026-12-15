import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function SideNavSpec() {
  return (
    <SpecForCode
      sourceLabel="Side navigation source"
      sourcePath="gateway/patterns/SideNav"
      code={`import { SideNav } from '@/patterns';

<SideNav
  items={items}                       // { id, label, icon, href, badge? }[]
  activeId="practice"
  student={{ name: 'Aarav Nair', detail: 'B.Tech CSE · 2027' }}
  collapsed={collapsed}
  onCollapsedChange={setCollapsed}
  onLogout={logout}
/>`}
      props={[
  {
    "prop": "items",
    "type": "SideNavItem[]",
    "notes": "Each item: id, label (one or two words, sentence case), icon, href, badge? (shown only above zero)."
  },
  {
    "prop": "activeId",
    "type": "string",
    "notes": "The section the page belongs to. One at a time; a sub-page keeps its parent active."
  },
  {
    "prop": "collapsed, onCollapsedChange",
    "type": "boolean, (collapsed) => void",
    "notes": "The icon rail. A badge becomes a dot and the count moves into the tooltip and the name."
  },
  {
    "prop": "student",
    "type": "{ name, detail, href? }",
    "notes": "Name and programme and batch: “B.Tech CSE · 2027”."
  },
  {
    "prop": "onLogout",
    "type": "() => void",
    "notes": "Log out action."
  },
  {
    "prop": "onNavigate",
    "type": "(id) => void",
    "notes": "Called when a destination is chosen. The drawer closes from here."
  },
  {
    "prop": "id",
    "type": "string",
    "notes": "The id the collapse toggle controls."
  },
  {
    "prop": "SideNavDrawer open, onClose, children",
    "type": "boolean, () => void, ReactNode",
    "notes": "The drawer on narrow screens."
  }
]}
    />
  );
}
