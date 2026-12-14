/*
 * All on-screen text. To add a language, copy the `en` block, give it the
 * language code (e.g. `es`, `hi`, `fr`) and translate the values. Players get
 * it automatically when their browser is set to that language, or by visiting
 * ?lang=xx. Missing keys fall back to English.
 *
 * Optional `themes` block translates theme and item names:
 *   themes: { fruit: { name: 'Fruta', items: ['Manzana','Plátano','Uvas','Fresa','Sandía','Cereza'] } }
 *
 * {n}, {total}, {max} etc. are placeholders filled in by the app.
 */
window.GADBAD_STRINGS = {
  en: {
    todaySet: "Today's set",
    practiceSet: 'Practice set',
    howTo: 'How to play',
    meaning: 'Gadbad (गड़बड़) is Hindi for a mess.',
    rule1: 'These {total} things are in a secret order. Find it.',
    rule2: 'Tap two to swap them. You get {max} swaps.',
    rule3: 'After each swap you see how many are in the right place. Use the ▲ and ▼ to work out where each one belongs.',
    rule4: 'A new set every day at midnight, your time.',
    gotIt: 'Play',
    rulesGoal: '🎯 These {total} are in a hidden order. Find it!',
    rulesHow: 'Tap two to swap them. The count shows how many are in the right spot. You have {max} swaps.',
    hintStart: '👆 Tap any item to pick it up.',
    hintPicked: '{item} picked. Now tap another item to swap them.',
    hintUp: '▲ Nice! That swap put {d} more in the right spot.',
    hintDown: '▼ That swap moved {d} out of the right spot. Try another pair, or swap them back.',
    hintSame: 'No change to the count. Try a different pair.',
    nRight: '{n} of {total} in the right spot',
    allRight: 'All {total} right!',
    swapsLeft: '{n} left',
    outOfSwaps: 'Out of swaps',
    lostTitle: 'So close!',
    lostSub: 'Out of swaps. Here is the hidden order:',
    solvedIn1: 'Solved in 1 swap',
    solvedInN: 'Solved in {n} swaps',
    r_genius: 'Genius', r_great: 'Great', r_good: 'Good', r_phew: 'Phew',
    share: 'Share',
    copied: 'Copied results to clipboard',
    copyFail: 'Could not copy. Try again.',
    statistics: 'Statistics',
    played: 'Played', winPct: 'Win %', streak: 'Current streak', best: 'Max streak',
    distribution: 'Swap distribution',
    nextIn: 'Next set in',
    refresh: 'now. Refresh to play',
    seeResults: 'See results',
    practice: 'Practice round',
    backToDaily: "Back to today's puzzle",
    practiceTag: 'Practice',
    noStats: 'Play today’s puzzle to start your stats.',
    backToPuzzle: 'Back to puzzle',
    close: 'Close',
    stats: 'Statistics',
    help: 'How to play',
    feedback: 'Feedback',
    privacy: 'No sign-up, no ads, no tracking. Your stats stay on this device.'
  }
};
