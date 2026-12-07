/*
 * All on-screen text. To add a language, copy the `en` block, give it the
 * language code (e.g. `es`, `hi`, `fr`) and translate the values. Players get
 * it automatically when their browser is set to that language, or by visiting
 * ?lang=xx. Missing keys fall back to English.
 *
 * Optional `themes` block translates theme and item names:
 *   themes: { fruit: { name: 'Fruta', items: ['Manzana','Plátano','Uvas','Fresa','Sandía'] } }
 *
 * {n}, {s}, {d} etc. are placeholders filled in by the app.
 */
window.GADBAD_STRINGS = {
  en: {
    tagline: 'Five things, jumbled. Can you sort the mess?',
    todaySet: "Today's set",
    practiceSet: 'Practice set',
    howTo: 'How to play',
    meaning: 'Gadbad (गड़बड़) is Hindi for a mess.',
    rule1: 'Five things are in a secret order. Find it.',
    rule2: 'Tap two to swap them. You get {max} swaps.',
    rule3: 'After each swap you see how many are in the right place. Use the ▲ and ▼ to work out where each one belongs.',
    rule4: 'A new set every day at midnight, your time.',
    gotIt: 'Got it',
    tapTwo: 'Tap two to swap',
    nRight: '{n} of {total} right',
    allRight: 'All five right!',
    swapsLeft: '{n} left',
    outOfSwaps: 'Out of swaps',
    lostTitle: 'So close. Out of swaps.',
    lostSub: 'Here is the hidden order:',
    solvedIn1: 'Solved in 1 swap.',
    solvedInN: 'Solved in {n} swaps.',
    r_genius: 'Genius', r_great: 'Great', r_good: 'Good', r_phew: 'Phew',
    share: 'Share',
    shareWa: 'WhatsApp',
    copy: 'Copy',
    copied: 'Copied!',
    copyFail: 'Select the text above to copy',
    statistics: 'Statistics',
    played: 'Played', winPct: 'Win %', streak: 'Streak', best: 'Best streak',
    distribution: 'Swaps needed',
    nextIn: 'Next set in',
    refresh: 'now. Refresh to play',
    practice: 'Practice round',
    backToDaily: "Back to today's puzzle",
    practiceTag: 'Practice',
    noStats: 'Play today’s puzzle to start your stats.',
    close: 'Close',
    stats: 'Statistics',
    help: 'How to play',
    feedback: 'Feedback',
    privacy: 'No sign-up, no ads, no tracking. Your stats stay on this device.',
    install: 'Add to home screen'
  }
};
