// components/press/PressContent.tsx
// The Press & Festivals story, in one calm rhythm (same blocks on the home page and the Press page):
//   Festival recognitions  ->  Cannes  ->  Press coverage  ->  Media & EPK requests
// Alternating page / alternate-band backgrounds, same width and padding as every other section.
import { FestivalCircuit } from './FestivalCircuit';
import { CannesBadge } from './CannesBadge';
import { CoverageWire } from './CoverageWire';
import { EpkBlock } from './EpkBlock';
import { WRAP, BLOCK } from '../ui/layout';

export const PressContent = () => (
  <>
    <div className="bg-bg">
      <div className={`${WRAP} ${BLOCK}`}><FestivalCircuit /></div>
    </div>
    <div className="bg-bg2 border-y border-line">
      <div className={`${WRAP} ${BLOCK}`}><CannesBadge /></div>
    </div>
    <div className="bg-bg">
      <div className={`${WRAP} ${BLOCK}`}><CoverageWire /></div>
    </div>
    <div className="bg-bg2 border-t border-line">
      <div className={`${WRAP} ${BLOCK}`}><EpkBlock /></div>
    </div>
  </>
);

export default PressContent;
