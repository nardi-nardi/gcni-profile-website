'use client';

import { useHub } from '../../hub/HubContext';
import DataSantri from './DataSantri';
import Gerbang from './Gerbang';
import Halaqah from './Halaqah';
import KabarAnak from './KabarAnak';
import HubNilai from './NilaiRapor';

const halaman = { wali: KabarAnak, santri: KabarAnak, ustadz: Halaqah, guru: HubNilai, security: Gerbang, admin: DataSantri };

const HubBeranda = () => {
  const Halaman = halaman[useHub().peran];
  return <Halaman />;
};

export default HubBeranda;
