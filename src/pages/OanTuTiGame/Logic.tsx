import { LuaChon, KetQua } from '@/services/OanTuTiGame/typings';


export const OptionList: LuaChon[] = ['KEO', 'BUA', 'BAO'];
export const getIcon = (opt: LuaChon): string => {
  if (opt === 'KEO') return 'Kéo';
  if (opt === 'BUA') return 'Búa';
  return 'Bao';
};

export const NpcChonRandom = (): LuaChon => {
  const viTriRandom = Math.floor(Math.random() * 3);
  return OptionList[viTriRandom];
};

export const KetQuaCuoi = (nguoi: LuaChon, npc: LuaChon): KetQua => {
  if (nguoi === npc) return 'HOA';
  if (
    (nguoi === 'KEO' && npc === 'BAO') ||
    (nguoi === 'BUA' && npc === 'KEO') ||
    (nguoi === 'BAO' && npc === 'BUA')
  ) {
    return 'THANG';
  }
  
  return 'THUA';
};