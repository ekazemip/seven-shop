import SvgAirConditionerIcon from './air-conditioner-icon';
import SvgDishwasherIcon from './dishwasher-icon';
import SvgFridgeIcon from './fridge-icon';
import SvgKettleIcon from './kettle-icon';
import SvgMicrowaveIcon from './microwave-icon';
import SvgOvenIcon from './oven-icon';
import SvgProductsIcon from './products-icon';
import SvgVacuumIcon from './vacuum-icon';
import SvgWasherIcon from './washer-icon';
import type { ComponentType, SVGProps } from 'react';

export const categoryIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>> | undefined> = {
  'air-conditioner-cat': SvgAirConditionerIcon,
  'dishwasher-cat': SvgDishwasherIcon,
  'fridge-cat': SvgFridgeIcon,
  'kettle-cat': SvgKettleIcon,
  'microwave-cat': SvgMicrowaveIcon,
  'oven-cat': SvgOvenIcon,
  'products-cat': SvgProductsIcon,
  'vacuum-cat': SvgVacuumIcon,
  'washer-cat': SvgWasherIcon,
};
