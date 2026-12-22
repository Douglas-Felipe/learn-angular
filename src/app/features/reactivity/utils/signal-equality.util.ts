import { EQUALITY_POINTS_STEP } from '../data/equality-demo.data';
import {
  EqualityBehavior,
  EqualityCaseId,
  EqualityPanelKind,
  EqualityUser,
} from '../interfaces/equality-demo.interface';

const compareAllFields = (a: EqualityUser, b: EqualityUser): boolean =>
  a.nome === b.nome && a.pontos === b.pontos;

const addPoints = (user: EqualityUser): EqualityUser => ({
  ...user,
  pontos: user.pontos + EQUALITY_POINTS_STEP,
});

/** O que cada painel executa de fato; os trechos de código da tela descrevem estas funções. */
export const EQUALITY_BEHAVIORS: Readonly<
  Record<EqualityCaseId, Readonly<Record<EqualityPanelKind, EqualityBehavior>>>
> = {
  mutation: {
    bug: {
      equal: Object.is,
      // Mutação proposital: é o bug demonstrado.
      change: (user) => {
        user.pontos += EQUALITY_POINTS_STEP;
        return user;
      },
    },
    fixed: { equal: Object.is, change: addPoints },
  },
  'same-content': {
    bug: { equal: Object.is, change: (user) => ({ ...user }) },
    fixed: { equal: compareAllFields, change: (user) => ({ ...user }) },
  },
  'incomplete-equal': {
    bug: { equal: (a, b) => a.nome === b.nome, change: addPoints },
    fixed: { equal: compareAllFields, change: addPoints },
  },
};
