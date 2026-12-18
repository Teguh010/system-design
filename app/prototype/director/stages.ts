import { CartStage } from './CartStage';
import { IntroStage } from './IntroStage';
import { ClickStage } from './ClickStage';
import { CapacityStage } from './CapacityStage';
import { BalancerStage } from './BalancerStage';

export const stages = { '00': IntroStage, '01': ClickStage, '02': CapacityStage, '03': BalancerStage, '04': CartStage };
