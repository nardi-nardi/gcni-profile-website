'use client';

import { useHub } from '../../hub/HubContext';
import DataSantri from './DataSantri';
import Gerbang from './Gerbang';
import Halaqah from './Halaqah';
import KabarAnak from './KabarAnak';

const halaman = { wali: KabarAnak, santri: KabarAnak, ustadz: Halaqah, security: Gerbang, admin: DataSantri };

const HubBeranda = () => {
  const Halaman = halaman[useHub().peran];
  return <Halaman />;
};

export default HubBeranda;
