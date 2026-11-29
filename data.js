// ==========================================================================
// 104 ✦ — Playbook Data (Dec 2026 – Jul 2029, 128 Weekly Blocks)
// Exact resource, book, film, and task text from the playbook PDF.
// ==========================================================================

const PLAYBOOK_MONTHS = [
  { key: '2026-12', label: 'Dec 2026', phase: 'Parallel foundations', theme: 'Python foundations', personalFocus: 'English introduction; Spanish pronunciation; guitar open chords; flute posture and breath.', book: 'Review notes or choose a short book', film: 'Your choice', colorVar: '--c-core-head' },
  { key: '2027-01', label: 'Jan 2027', phase: 'Parallel foundations', theme: 'Semester 3 + Python', personalFocus: 'Spanish greetings; guitar chord changes; flute sustained notes.', book: 'Atomic Habits', film: 'The Shawshank Redemption', colorVar: '--c-dsa-head' },
  { key: '2027-02', label: 'Feb 2027', phase: 'Parallel foundations', theme: 'DSA 30 / mathematics', personalFocus: 'Spanish present tense; English shadowing; guitar strumming; flute basic scale.', book: 'Deep Work', film: 'Good Will Hunting', colorVar: '--c-mldata-head' },
  { key: '2027-03', label: 'Mar 2027', phase: 'Parallel foundations', theme: 'DSA 50 / Project 1', personalFocus: 'Record English speech; learn framing; play simple melodies on both instruments.', book: 'The Psychology of Money', film: 'The Social Network', colorVar: '--c-fs-head' },
  { key: '2027-04', label: 'Apr 2027', phase: 'Parallel foundations', theme: 'DSA 70 / data science', personalFocus: 'Spanish listening; guitar rhythm; flute articulation; install Resolve.', book: 'How to Win Friends and Influence People', film: 'The Pursuit of Happyness', colorVar: '--c-gate-head' },
  { key: '2027-05', label: 'May 2027', phase: 'Parallel foundations', theme: 'DSA 90 / Project 2', personalFocus: 'Edit first short video; Spanish everyday phrases; practise music with metronome.', book: 'The Alchemist', film: 'Interstellar', colorVar: '--c-books-head' },
  { key: '2027-06', label: 'Jun 2027', phase: 'Parallel foundations', theme: 'DSA 110 / exams', personalFocus: 'Maintain habits; Spanish A1 review; record a two-minute English explanation.', book: 'Mindset', film: 'Whiplash', colorVar: '--c-acad-head' },
  { key: '2027-07', label: 'Jul 2027', phase: 'Parallel foundations', theme: 'DSA 130 / Project 3', personalFocus: 'Spanish A2 basics; guitar fingerpicking; flute scale practice; editing cuts.', book: 'The 7 Habits of Highly Effective People', film: 'The Grand Budapest Hotel', colorVar: '--c-guitar-head' },
  { key: '2027-08', label: 'Aug 2027', phase: 'Parallel foundations', theme: 'DSA 150 / Internship 1 target', personalFocus: 'English conversations; flute phrasing; guitar barre chords; colour correction.', book: "So Good They Can't Ignore You", film: 'La La Land', colorVar: '--c-movies-head' },
  { key: '2027-09', label: 'Sep 2027', phase: 'Intermediate data science', theme: 'DSA 170 / ML evaluation', personalFocus: 'Spanish past tense; music repertoire; basic lighting.', book: 'The Courage to Be Disliked', film: 'The Truman Show', colorVar: '--c-mldata-head' },
  { key: '2027-10', label: 'Oct 2027', phase: 'Deep learning', theme: 'DSA 190 / Project 4', personalFocus: 'Spanish conversation; guitar and flute recordings; sound design.', book: 'Meditations', film: 'The Secret Life of Walter Mitty', colorVar: '--c-core-head' },
  { key: '2027-11', label: 'Nov 2027', phase: 'Deep learning applications', theme: 'DSA 210 / research exploration', personalFocus: 'Start German A1; Spanish maintenance; music scales; cinematic shots.', book: 'Sapiens', film: 'Arrival', colorVar: '--c-lang-head' },
  { key: '2027-12', label: 'Dec 2027', phase: 'Exams and research', theme: 'DSA 230 / Project 5', personalFocus: 'German pronunciation; Spanish listening; complete a short cinematic sequence.', book: "Man's Search for Meaning", film: '12 Angry Men', colorVar: '--c-gate-head' },
  { key: '2028-01', label: 'Jan 2028', phase: 'Internship target 2 + deployment', theme: 'DSA 245 / deep learning', personalFocus: 'Maintain languages; play complete songs on guitar and flute.', book: 'The Pragmatic Programmer', film: 'The Prestige', colorVar: '--c-fs-head' },
  { key: '2028-02', label: 'Feb 2028', phase: 'MLOps + research', theme: 'DSA 265 / neural networks', personalFocus: 'German basic sentences; Spanish speaking; Fairlight audio editing.', book: 'The Almanack of Naval Ravikant', film: 'The Imitation Game', colorVar: '--c-mldata-head' },
  { key: '2028-03', label: 'Mar 2028', phase: 'Integrated engineering', theme: 'DSA 285 / Project 6', personalFocus: 'Camera movement; music phrasing; English presentation.', book: 'The Art of Thinking Clearly', film: 'Blade Runner 2049', colorVar: '--c-core-head' },
  { key: '2028-04', label: 'Apr 2028', phase: 'Portfolio + manuscript', theme: 'DSA 305 / specialization', personalFocus: 'Spanish A2 assessment; German listening; basic music theory.', book: 'Make It Stick', film: 'Parasite', colorVar: '--c-track-head' },
  { key: '2028-05', label: 'May 2028', phase: 'Exams and submissions', theme: 'DSA 325 / core CS', personalFocus: 'Short dialogue video; English discussion; maintain music and languages.', book: 'Essentialism', film: '1917', colorVar: '--c-acad-head' },
  { key: '2028-06', label: 'Jun 2028', phase: 'Internship target 3', theme: 'DSA 345 / Internship 2 target', personalFocus: 'Spanish conversation; German A1 grammar; record instrument practice.', book: 'Show Your Work!', film: 'Cinema Paradiso', colorVar: '--c-dsa-head' },
  { key: '2028-07', label: 'Jul 2028', phase: 'DSA strengthening', theme: 'DSA 365 / Project 7', personalFocus: 'Spanish A2/B1 practice; German revision; colour grading.', book: 'The Creative Act', film: 'The Motorcycle Diaries', colorVar: '--c-dsa-head' },
  { key: '2028-08', label: 'Aug 2028', phase: 'DSA trees and graphs', theme: 'DSA 385 / paper submission', personalFocus: 'Professional English; create short film; maintain music.', book: 'Steal Like an Artist', film: 'The Lives of Others', colorVar: '--c-dsa-head' },
  { key: '2028-09', label: 'Sep 2028', phase: 'DP and algorithms', theme: 'DSA 405 / Project 8', personalFocus: 'Maintain Spanish, German, guitar and flute; publish a video if time allows.', book: 'Start with Why', film: 'Coco', colorVar: '--c-dsa-head' },
  { key: '2028-10', label: 'Oct 2028', phase: 'CS fundamentals', theme: 'DSA 425 / Internship 3 target', personalFocus: 'Interview English; maintain creative hobbies.', book: 'Never Split the Difference', film: 'Moneyball', colorVar: '--c-gym-head' },
  { key: '2028-11', label: 'Nov 2028', phase: 'Systems and APIs', theme: 'DSA 450 / interviews', personalFocus: 'Language and music maintenance; one film per week if feasible.', book: 'The War of Art', film: 'Dead Poets Society', colorVar: '--c-fs-head' },
  { key: '2028-12', label: 'Dec 2028', phase: 'Exam + applications', theme: 'DSA 475 / placement', personalFocus: 'Review language progress; record guitar and flute performances.', book: 'The Little Prince', film: 'Perfect Days', colorVar: '--c-gate-head' },
  { key: '2029-01', label: 'Jan 2029', phase: 'ML interviews', theme: 'DSA 500 / final milestone', personalFocus: 'Assess English, Spanish, German, music and creative portfolio.', book: 'Review notes or choose a short book', film: 'Your choice', colorVar: '--c-core-head' },
  { key: '2029-02', label: 'Feb 2029', phase: 'Contingency extension', theme: 'ML system design', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' },
  { key: '2029-03', label: 'Mar 2029', phase: 'Contingency extension', theme: 'Advanced optional topic', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' },
  { key: '2029-04', label: 'Apr 2029', phase: 'Contingency extension', theme: 'Interview consolidation', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' },
  { key: '2029-05', label: 'May 2029', phase: 'Contingency extension', theme: 'Exams and maintenance', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' },
  { key: '2029-06', label: 'Jun 2029', phase: 'Contingency extension', theme: 'Placement sprint', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' },
  { key: '2029-07', label: 'Jul 2029', phase: 'Contingency extension', theme: 'Placement readiness', personalFocus: 'Contingency extension: maintain English, Spanish, German, guitar, flute, reading and creative skills.', book: 'Your choice', film: 'Your choice', colorVar: '--c-gate-head' }
];

const PLAN_WEEKS = [
  {
    id: 1,
    month: '2026-12',
    daysRange: 'Days 1–7 · 1–7 Dec 2026',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w001_c1', block: 'Core study', text: 'Install Python, VS Code and Git; learn variables and input/output.' },
      { id: 'w001_c2', block: 'Core study', text: 'Study: Python for Everybody - Variables and expressions.' },
      { id: 'w001_c3', block: 'Core study', text: "Technical reading: Python for Everybody (Severance) read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w001_c4', block: 'Core study', text: 'Evidence: Write a small worked example and save it with notes.' },
      { id: 'w001_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w001_d1', block: 'DSA', text: 'DSA: practise basic Python exercises.' },
      { id: 'w001_p1', block: 'Personal', text: 'Personal: Pronunciation and listening in Spanish; English 2-minute recording; guitar/flute: technique and tone. Study one tutorial or shot example.' },
      { id: 'w001_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w001_p3', block: 'Personal', text: 'Read quarter 1 of monthly book' },
      { id: 'w001_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w001_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Python setup, variables and input (CS50P; Python Crash Course)' },
      { id: 'w001_f1', block: 'Full stack', text: 'Full stack: HTML tags (MDN web curriculum; HTML and CSS (Duckett) - HTML tags)' },
      { id: 'w001_g1', block: 'GATE DA', text: "GATE DA: Algebra and fractions; solve 10-20 relevant questions or scheduled mock; log errors. (Thomas' Calculus / Mathematics for Machine Learning; Math for ML book)" }
    ]
  },
  {
    id: 2,
    month: '2026-12',
    daysRange: 'Days 8–14 · 8–14 Dec 2026',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w002_c1', block: 'Core study', text: 'Learn conditions and loops; write 15 small programs.' },
      { id: 'w002_c2', block: 'Core study', text: 'Study: Python for Everybody - Conditionals and iteration.' },
      { id: 'w002_c3', block: 'Core study', text: "Technical reading: Python for Everybody (Severance) read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w002_c4', block: 'Core study', text: 'Evidence: Complete a lab or exercise independently; record errors.' },
      { id: 'w002_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w002_d1', block: 'DSA', text: 'DSA: practise basic Python exercises.' },
      { id: 'w002_p1', block: 'Personal', text: 'Personal: Vocabulary and sentence building in Spanish; English 2-minute recording; guitar/flute: rhythm and scales. Practise a short clip or shot.' },
      { id: 'w002_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w002_p3', block: 'Personal', text: 'Read quarter 2 of monthly book' },
      { id: 'w002_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w002_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Conditions and loops (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w002_f1', block: 'Full stack', text: 'Full stack: Forms and semantic HTML (MDN web curriculum; HTML and CSS (Duckett) - Forms and semantic HTML)' },
      { id: 'w002_g1', block: 'GATE DA', text: "GATE DA: Functions and equations; solve 10-20 relevant questions or scheduled mock; log errors. (Thomas' Calculus / Mathematics for Machine Learning; Math for ML book)" }
    ]
  },
  {
    id: 3,
    month: '2026-12',
    daysRange: 'Days 15–21 · 15–21 Dec 2026',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w003_c1', block: 'Core study', text: 'Learn functions, lists, dictionaries and strings.' },
      { id: 'w003_c2', block: 'Core study', text: 'Study: Python for Everybody - Functions, strings and collections.' },
      { id: 'w003_c3', block: 'Core study', text: "Technical reading: Python for Everybody (Severance) read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w003_c4', block: 'Core study', text: 'Evidence: Apply the concept to a notebook, code sample or written explanation.' },
      { id: 'w003_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w003_d1', block: 'DSA', text: 'DSA: practise basic Python exercises.' },
      { id: 'w003_p1', block: 'Personal', text: 'Personal: Speaking and recall in Spanish; English 2-minute recording; guitar/flute: song or melody practice. Edit, improve sound or colour.' },
      { id: 'w003_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w003_p3', block: 'Personal', text: 'Read quarter 3 of monthly book' },
      { id: 'w003_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w003_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Functions and strings (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w003_f1', block: 'Full stack', text: 'Full stack: CSS selectors and typography (MDN web curriculum; HTML and CSS (Duckett) - CSS selectors and typography)' },
      { id: 'w003_g1', block: 'GATE DA', text: 'GATE DA: Counting basics; solve 10-20 relevant questions or scheduled mock; log errors. (Official previous papers / error notebook; GATE reference; R.S. Aggarwal for aptitude gaps)' }
    ]
  },
  {
    id: 4,
    month: '2026-12',
    daysRange: 'Days 22–28 · 22–28 Dec 2026',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w004_c1', block: 'Core study', text: 'Revise Python and prepare semester exams.' },
      { id: 'w004_c2', block: 'Core study', text: 'Study: Python for Everybody - Exercises and review.' },
      { id: 'w004_c3', block: 'Core study', text: "Technical reading: Python for Everybody (Severance) read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w004_c4', block: 'Core study', text: 'Evidence: Review mistakes and commit or document the weekly result.' },
      { id: 'w004_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w004_d1', block: 'DSA', text: 'DSA: practise basic Python exercises.' },
      { id: 'w004_p1', block: 'Personal', text: 'Personal: Review and self-test in Spanish; English 2-minute recording; guitar/flute: record and review. Export and review a short clip.' },
      { id: 'w004_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w004_p3', block: 'Personal', text: 'Read quarter 4 of monthly book' },
      { id: 'w004_p4', block: 'Personal', text: 'Featured film: Your choice' },
      { id: 'w004_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Lists and dictionaries; Git basics (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w004_f1', block: 'Full stack', text: 'Full stack: Box model and Flexbox (MDN web curriculum; HTML and CSS (Duckett) - Box model and Flexbox)' },
      { id: 'w004_g1', block: 'GATE DA', text: 'GATE DA: Aptitude diagnostic; solve 10-20 relevant questions or scheduled mock; log errors. (Official previous papers / error notebook; GATE reference; R.S. Aggarwal for aptitude gaps)' }
    ]
  },
  {
    id: 5,
    month: '2027-01',
    daysRange: 'Days 1–7 · 1–7 Jan 2027',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w005_c1', block: 'Core study', text: 'Revise university subjects and past papers.' },
      { id: 'w005_c2', block: 'Core study', text: 'Study: NPTEL / university notes - Past papers.' },
      { id: 'w005_c3', block: 'Core study', text: "Technical reading: Your prescribed textbook and past papers read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w005_c4', block: 'Core study', text: 'Evidence: Complete one timed past paper and correct mistakes.' },
      { id: 'w005_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w005_d1', block: 'DSA', text: 'DSA: light revision only.' },
      { id: 'w005_p1', block: 'Personal', text: 'Personal: Pronunciation and listening in Spanish; English 2-minute recording; guitar/flute: technique and tone. Study one tutorial or shot example.' },
      { id: 'w005_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w005_p3', block: 'Personal', text: 'Read quarter 1 of monthly book' },
      { id: 'w005_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w005_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Files and exceptions (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w005_f1', block: 'Full stack', text: 'Full stack: CSS Grid and responsive layout (MDN web curriculum; HTML and CSS (Duckett) CSS Grid and responsive layout)' },
      { id: 'w005_g1', block: 'GATE DA', text: 'GATE DA: Vectors; solve 10-20 relevant questions or scheduled mock; log errors. (Strang: Introduction to Linear Algebra; 3Blue1Brown)' }
    ]
  },
  {
    id: 6,
    month: '2027-01',
    daysRange: 'Days 8–14 · 8–14 Jan 2027',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w006_c1', block: 'Core study', text: 'Prioritize exams; keep coding light.' },
      { id: 'w006_c2', block: 'Core study', text: 'Study: NPTEL / university notes - Timed revision.' },
      { id: 'w006_c3', block: 'Core study', text: "Technical reading: Your prescribed textbook and past papers read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w006_c4', block: 'Core study', text: 'Evidence: Complete one timed past paper and correct mistakes.' },
      { id: 'w006_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w006_d1', block: 'DSA', text: 'DSA: light revision only.' },
      { id: 'w006_p1', block: 'Personal', text: 'Personal: Vocabulary and sentence building in Spanish; English 2-minute recording; guitar/flute: rhythm and scales. Practise a short clip or shot.' },
      { id: 'w006_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w006_p3', block: 'Personal', text: 'Read quarter 2 of monthly book' },
      { id: 'w006_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w006_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Classes and debugging (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w006_f1', block: 'Full stack', text: 'Full stack: JS variables and operators (MDN JavaScript; Eloquent JavaScript - JS variables and operators)' },
      { id: 'w006_g1', block: 'GATE DA', text: 'GATE DA: Matrices; solve 10-20 relevant questions or scheduled mock; log errors. (Strang: Introduction to Linear Algebra; 3Blue1Brown)' }
    ]
  },
  {
    id: 7,
    month: '2027-01',
    daysRange: 'Days 15–21 · 15–21 Jan 2027',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w007_c1', block: 'Core study', text: 'Learn files, exceptions and OOP after exams.' },
      { id: 'w007_c2', block: 'Core study', text: 'Study: Python for Everybody - Files, exceptions and objects.' },
      { id: 'w007_c3', block: 'Core study', text: "Technical reading: Python for Everybody (Severance) read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w007_c4', block: 'Core study', text: 'Evidence: Apply the concept to a notebook, code sample or written explanation.' },
      { id: 'w007_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w007_d1', block: 'DSA', text: 'DSA: practise 3-5 new problems and revisit two mistakes.' },
      { id: 'w007_p1', block: 'Personal', text: 'Personal: Speaking and recall in Spanish; English 2-minute recording; guitar/flute: song or melody practice. Edit, improve sound or colour.' },
      { id: 'w007_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w007_p3', block: 'Personal', text: 'Read quarter 3 of monthly book' },
      { id: 'w007_p4', block: 'Personal', text: 'Film of your choice (optional)' },
      { id: 'w007_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Modules and testing (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w007_f1', block: 'Full stack', text: 'Full stack: JS functions and loops (MDN JavaScript; Eloquent JavaScript - JS functions and loops)' },
      { id: 'w007_g1', block: 'GATE DA', text: 'GATE DA: Linear systems; solve 10-20 relevant questions or scheduled mock; log errors. (Strang: Introduction to Linear Algebra; 3Blue1Brown)' }
    ]
  },
  {
    id: 8,
    month: '2027-01',
    daysRange: 'Days 22–28 · 22–28 Jan 2027',
    phase: 'Parallel foundations',
    tasks: [
      { id: 'w008_c1', block: 'Core study', text: 'Solve 10 basic DSA problems and review mistakes.' },
      { id: 'w008_c2', block: 'Core study', text: 'Study: NeetCode roadmap - Arrays and hashing.' },
      { id: 'w008_c3', block: 'Core study', text: "Technical reading: Grokking Algorithms (Bhargava), relevant pattern read the section matching this week's topic (10-15 pages or equivalent)." },
      { id: 'w008_c4', block: 'Core study', text: 'Evidence: Review mistakes and commit or document the weekly result.' },
      { id: 'w008_a1', block: 'Academics', text: 'Academics: revise lectures and assignments.' },
      { id: 'w008_d1', block: 'DSA', text: 'DSA: practise 3-5 new problems and revisit two mistakes.' },
      { id: 'w008_p1', block: 'Personal', text: 'Personal: Review and self-test in Spanish; English 2-minute recording; guitar/flute: record and review. Export and review a short clip.' },
      { id: 'w008_p2', block: 'Personal', text: 'Practice: English | Spanish | Guitar | Flute | Resolve' },
      { id: 'w008_p3', block: 'Personal', text: 'Read quarter 4 of monthly book' },
      { id: 'w008_p4', block: 'Personal', text: 'Featured film: The Shawshank Redemption' },
      { id: 'w008_m1', block: 'ML / Data parallel', text: 'ML/data parallel: Independent Python exercises (CS50P; Python Crash Course - relevant topic)' },
      { id: 'w008_f1', block: 'Full stack', text: 'Full stack: JS arrays and objects (MDN JavaScript; Eloquent JavaScript - JS arrays and objects)' },
      { id: 'w008_g1', block: 'GATE DA', text: 'GATE DA: Rank and PYQs; solve 10-20 relevant questions or scheduled mock; log errors. (Strang: Introduction to Linear Algebra; 3Blue1Brown)' }
    ]
  }
];
