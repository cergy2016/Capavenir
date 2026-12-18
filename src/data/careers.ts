import { Career } from '../types/orientation';
import { EXISTING_64_CAREERS_RAW } from './careers64';
import { enrichExisting64 } from './enrichExisting64';
import { CAT_A_CAREERS } from './catalog/catA';
import { CAT_B_CAREERS } from './catalog/catB';
import { CAT_C_CAREERS } from './catalog/catC';
import { CAT_D_CAREERS } from './catalog/catD';
import { CAT_E_CAREERS } from './catalog/catE';
import { CAT_F_CAREERS } from './catalog/catF';
import { CAT_G_CAREERS } from './catalog/catG';
import { CAT_H_CAREERS } from './catalog/catH';
import { CAT_I_CAREERS } from './catalog/catI';
import { CAT_J_CAREERS } from './catalog/catJ';
import { CAT_K_CAREERS } from './catalog/catK';
import { CAT_L_CAREERS } from './catalog/catL';
import { CAT_M_CAREERS } from './catalog/catM';

export const CAREERS: Career[] = [
  ...enrichExisting64(EXISTING_64_CAREERS_RAW),
  ...CAT_A_CAREERS,
  ...CAT_B_CAREERS,
  ...CAT_C_CAREERS,
  ...CAT_D_CAREERS,
  ...CAT_E_CAREERS,
  ...CAT_F_CAREERS,
  ...CAT_G_CAREERS,
  ...CAT_H_CAREERS,
  ...CAT_I_CAREERS,
  ...CAT_J_CAREERS,
  ...CAT_K_CAREERS,
  ...CAT_L_CAREERS,
  ...CAT_M_CAREERS,
];

export const CAREERS_BY_ID: Record<string, Career> = CAREERS.reduce(
  (acc, career) => {
    acc[career.id] = career;
    return acc;
  },
  {} as Record<string, Career>
);
