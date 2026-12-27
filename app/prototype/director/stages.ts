import { InternetStage } from './InternetStage';
import { ProductStage } from './ProductStage';
import { OrientationStage } from './OrientationStage';
import { SearchStage } from './SearchStage';
import { RetryStage } from './RetryStage';
import { StockStage } from './StockStage';
import { CartStage } from './CartStage';
import { IntroStage } from './IntroStage';
import { ClickStage } from './ClickStage';
import { CapacityStage } from './CapacityStage';
import { BalancerStage } from './BalancerStage';

export const stages = { 'sd-00': OrientationStage, 'sd-01': ProductStage, 'sd-02': InternetStage, '00': IntroStage, '01': ClickStage, '02': CapacityStage, '03': BalancerStage, '04': CartStage, '05': StockStage, '06': RetryStage, '07': SearchStage };
