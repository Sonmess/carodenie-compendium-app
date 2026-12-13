// Game setup helpers, based on the "Príprava hry" section of the rules.

/** Goal tokens by player count: [hard, easy]. */
export const GOALS_BY_PLAYERS = {
  2: { hard: 3, easy: 2 },
  3: { hard: 4, easy: 2 },
  4: { hard: 4, easy: 3 },
  5: { hard: 4, easy: 4 },
}

/**
 * How many goal tokens to lay out.
 * @param {number} playerCount 2–5
 * @param {{ longGame?: boolean }} options  longer game = one extra hard goal
 */
export function goalsFor(playerCount, { longGame = false } = {}) {
  const base = GOALS_BY_PLAYERS[playerCount]
  if (!base) return null
  const hard = base.hard + (longGame ? 1 : 0)
  return { hard, easy: base.easy, total: hard + base.easy }
}

/**
 * Checklist for a multiplayer game.
 * @param {{ playerCount: number, animals: boolean, longGame: boolean, firstPlayer?: string }} game
 */
export function multiplayerSteps({ playerCount, animals, longGame, firstPlayer }) {
  const goals = goalsFor(playerCount, { longGame })
  const steps = [
    {
      title: 'Prvý hráč',
      text: firstPlayer
        ? `Začína ${firstPlayer}. Ťahy pokračujú v smere hodinových ručičiek.`
        : 'Začína ten, kto naposledy videl čiernu mačku (alebo ho vylosujte v appke).',
    },
    {
      title: 'Karty klanu a štartovacie elixíry',
      text: 'Každý dostane kartu klanu. Napravo od nej si položí štartovací elixír (písmeno S) podľa poradia v ťahu – číslo v trojuholníku.',
    },
    {
      title: 'Novicky',
      text: 'Každý si vezme do ruky dve novicky s rovnakým symbolom.',
    },
    {
      title: 'Herný plán a suroviny',
      text: 'Herný plán položte doprostred, nad neho vrecko so surovinami. Na každú z troch lokácií (hory, les, jazero) vytiahnite z vrecka 3 náhodné suroviny.',
    },
    {
      title: 'Ponuka kariet',
      text: 'Naľavo od surovín položte balíček elixírov, napravo balíček čarodejníc (oba lícom dole). Ku každej lokácii otočte jeden elixír a jednu čarodejnicu.',
    },
  ]
  if (playerCount >= 3) {
    steps.push({
      title: 'Odložte karty',
      text: 'Pri 3 a viac hráčoch vráťte do škatule 5 náhodných elixírov a 5 náhodných čarodejníc.',
    })
  }
  steps.push({
    title: 'Žetóny cieľov',
    text: `Pod plán vyložte ${goals.total} žetónov cieľov: ${goals.hard} ťažké (tmavá strana) a ${goals.easy} jednoduché (svetlá strana).${longGame ? ' Pridali ste jeden ťažký cieľ navyše pre dlhšiu hru.' : ''}`,
    highlight: true,
  })
  steps.push(
    animals
      ? {
          title: 'Variant so zvieratami',
          text: 'Strany žetónov so zvieratami môžete použiť. Odporúča sa pridať jeden alebo dva ciele so zvieratami nad uvedený počet.',
        }
      : {
          title: 'Bez zvierat',
          text: 'Strany žetónov cieľov so zvieratami úplne vynechajte (odporúča sa pri prvej hre).',
        },
  )
  return steps
}

/**
 * Checklist for a solo game against Ostara.
 * @param {{ animals: boolean, difficulty: { name: string, hardGoals?: number, ostaraGoals: boolean } }} game
 */
export function soloSteps({ animals, difficulty }) {
  return [
    {
      title: 'Vaša príprava',
      text: 'Pripravte si kartu klanu, štartovací elixír a dve novicky ako v bežnej hre. Herný plán, suroviny a ponuku kariet pripravte rovnako.',
    },
    {
      title: 'Ostara',
      text: 'Položte na stôl Ostarinu kartu klanu a pod ňu stĺpik jej žetónov. Ostara dostane jeden náhodný štartovací elixír.',
    },
    {
      title: 'Ciele',
      text: difficulty.hardGoals
        ? `Obtiažnosť ${difficulty.name}: vyložte ${difficulty.hardGoals} ťažké ciele. Zoraďte ich do radu od jednoduchých po ťažké zľava doprava.`
        : `Obtiažnosť ${difficulty.name}: Ostara ciele vôbec neplní. Žetóny cieľov zoraďte do radu od jednoduchých po ťažké zľava doprava.`,
      highlight: true,
    },
    animals
      ? {
          title: 'Variant so zvieratami',
          text: 'Ostara hrá aj so zvieratami – nechajte v hre všetky jej žetóny.',
        }
      : {
          title: 'Bez zvierat',
          text: 'Vráťte do škatule dva Ostarine žetóny so zvieratami a vynechajte strany cieľov so zvieratami.',
        },
    {
      title: 'Priebeh',
      text: 'Hrá sa 15 kôl v troch etapách po 5 kolách. Ostara hrá prvá. Jej čarodejnice kladte vedľa seba – všetky sú aktívne. Po každej etape zamiešajte všetky jej žetóny a vytvorte nový stĺpik.',
    },
  ]
}

/** Round tracker info for the solo game (15 rounds in 3 stages of 5). */
export const SOLO_ROUNDS = 15
export const SOLO_STAGE_LENGTH = 5

export function soloStage(round) {
  return Math.ceil(Math.min(Math.max(round, 1), SOLO_ROUNDS) / SOLO_STAGE_LENGTH)
}

/** Pick a random element using crypto when available. */
export function randomIndex(length) {
  if (length <= 0) return -1
  if (globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1)
    globalThis.crypto.getRandomValues(buf)
    return buf[0] % length
  }
  return Math.floor(Math.random() * length)
}
