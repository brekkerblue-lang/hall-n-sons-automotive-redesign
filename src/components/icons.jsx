import {
  LuPhone,
  LuMapPin,
  LuClock,
  LuMail,
  LuStar,
  LuArrowRight,
  LuMenu,
  LuX,
  LuWrench,
  LuShieldCheck,
  LuUsers,
  LuQuote,
  LuCheck,
  LuCog,
  LuSearch,
  LuDisc,
  LuTag,
  LuHeart,
} from 'react-icons/lu'

const registry = {
  phone: LuPhone,
  'map-pin': LuMapPin,
  clock: LuClock,
  mail: LuMail,
  star: LuStar,
  arrow: LuArrowRight,
  menu: LuMenu,
  x: LuX,
  wrench: LuWrench,
  shield: LuShieldCheck,
  users: LuUsers,
  quote: LuQuote,
  check: LuCheck,
  engine: LuCog,
  search: LuSearch,
  disc: LuDisc,
  tag: LuTag,
  heart: LuHeart,
}

export function Icon({ name, className }) {
  const Cmp = registry[name]
  if (!Cmp) return null
  return <Cmp className={className} aria-hidden="true" />
}
