export interface StudyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface StudyResult {
  code: 'A' | 'R' | 'S' | 'F' | 'T';
  name: string;
  question: string;
  answer: string;
  scope: string;
  metrics: StudyMetric[];
  evidence: string;
  next?: { label: string; href: string };
}

export const RESULTS: Record<StudyResult['code'], StudyResult> = {
  A: {
    code: 'A',
    name: 'Anti-meta teams',
    question: 'Can a team built around an off-meta anchor punish fixed metagame assumptions?',
    answer: 'In these fixtures, yes, but the edge weakened after the opponent pool changed.',
    scope: 'A reconstructed Hippowdon sand team, fixed Champions usage snapshots, mirrored seats, and agent-piloted games.',
    metrics: [
      { label: 'Held-out result', value: '0.75 PPG', detail: '3 wins in 4 games; bootstrap interval 0.25 to 1.00.' },
      { label: 'Meta assumption cost', value: '1.00 PPG', detail: 'Meta-tuned versus broadly tuned pilot against the anchored team.' },
      { label: 'Later usage snapshot', value: '-0.25 PPG', detail: 'The anchored team fell from 0.50 to 0.25 PPG after the pool shifted.' },
    ],
    evidence: 'docs/anti-meta.md',
  },
  R: {
    code: 'R',
    name: 'Rage Fist',
    question: 'Did Protect PP change the outcome effect of resetting Rage Fist on switch?',
    answer: 'No interaction appeared in the fixed-policy cohort, and Protect never ran out.',
    scope: '864 games across four isolated mechanic cells, mirrored seats, two fixed candidate policies, and three evaluation seeds.',
    metrics: [
      { label: 'Heuristic interaction', value: '0.0000 PPG', detail: '95% seed-bootstrap interval 0.0000 to 0.0000.' },
      { label: 'Random interaction', value: '0.0000 PPG', detail: 'The reset effect was the same at both PP caps.' },
      { label: 'Protect depletion', value: '0 games', detail: 'The minimum observed remainder was 3 PP in the 8 PP cells.' },
    ],
    evidence: 'docs/rage-fist-interaction.md',
  },
  S: {
    code: 'S',
    name: 'Speed',
    question: 'Can the legal stat system reverse a slow pivot and change who absorbs damage?',
    answer: 'Yes. The minimum-Speed build reversed move order in every normal and Trick Room pair.',
    scope: '1,536 fixed one-turn branches using equivalent legal builds under the EV and stat-point systems.',
    metrics: [
      { label: 'Normal order', value: '0/32 vs 32/32', detail: 'EV versus stat-point pivots moving first.' },
      { label: 'Normal HP effect', value: '+0.1397', detail: '95% interval 0.1202 to 0.1676 incoming HP lost.' },
      { label: 'Trick Room HP effect', value: '-0.1397', detail: '95% interval -0.1676 to -0.1202.' },
    ],
    evidence: 'docs/speed.md',
  },
  F: {
    code: 'F',
    name: 'Full transfer',
    question: 'How much did the source policy lose after moving to the complete Champions ruleset?',
    answer: 'The pooled pilot did not resolve a general transfer penalty or adaptation gain.',
    scope: 'Three training seeds, 53 complete matched evaluation blocks, held-out bulky and sand fixtures, and a five-parameter policy.',
    metrics: [
      { label: 'Whole-pool transfer loss', value: '-0.0011 PPG', detail: '95% training-seed interval -0.0588 to 0.0556.' },
      { label: 'Bulky transfer loss', value: '+0.0741 PPG', detail: '95% interval 0.0000 to 0.1111.' },
      { label: 'Adaptation recovery', value: '0.0000 PPG', detail: 'Identical observed outcomes after one generation.' },
    ],
    evidence: 'docs/full-transfer.md',
    next: { label: 'Open the sourced matchup desk', href: '/studies/f/matchups/' },
  },
  T: {
    code: 'T',
    name: 'Tera and Mega',
    question: 'Did a learned activation threshold transfer between Tera and Mega?',
    answer: 'The controlled pilot found direction-dependent loss and no measured recovery.',
    scope: 'A one-dimensional policy, three training seeds, fixed opponents, and a Champions rules background with only mechanic eligibility changed.',
    metrics: [
      { label: 'Tera to Mega loss', value: '+0.1111 PPG', detail: 'Observed interval 0.1111 to 0.1111 on the finite schedule.' },
      { label: 'Mega to Tera loss', value: '-0.1874 PPG', detail: '95% interval -0.3333 to -0.1111.' },
      { label: 'Adaptation recovery', value: '0.0000 PPG', detail: 'No measured recovery in either direction.' },
    ],
    evidence: 'docs/tera-mega.md',
  },
};
