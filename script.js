const IDIOMS = [
  {
    idiom: "Break the ice",
    meaning: "To start a conversation in a social situation and make people feel more comfortable.",
    example: "He told a joke to break the ice at the meeting.",
    visual: "🧊🔨"
  },
  {
    idiom: "Bite the bullet",
    meaning: "To face a difficult, painful, or unpleasant situation with courage.",
    example: "I hate going to the dentist, but I just have to bite the bullet.",
    visual: "😬🛡️"
  },
  {
    idiom: "Piece of cake",
    meaning: "Something that is very easy to accomplish.",
    example: "After weeks of practice, the final exam was a piece of cake.",
    visual: "🍰✨"
  },
  {
    idiom: "Spill the beans",
    meaning: "To accidentally or prematurely reveal a secret.",
    example: "We wanted the party to be a surprise, so don't spill the beans!",
    visual: "🫘🤫"
  },
  {
    idiom: "Under the weather",
    meaning: "Feeling slightly sick, tired, or unwell.",
    example: "She stayed home from work because she was feeling under the weather.",
    visual: "🌧️🤒"
  },
  {
    idiom: "Hit the nail on the head",
    meaning: "To describe a situation or problem with complete accuracy.",
    example: "You hit the nail on the head when you pointed out our budget issue.",
    visual: "🔨🎯"
  },
  {
    idiom: "Burn the midnight oil",
    meaning: "To work or study late into the night.",
    example: "He had to burn the midnight oil to finish the report before dawn.",
    visual: "🕯️📚"
  },
  {
    idiom: "Let the cat out of the bag",
    meaning: "To reveal a hidden fact or secret, often unintentionally.",
    example: "Tom let the cat out of the bag about their secret engagement.",
    visual: "🐱👜"
  },
  {
    idiom: "Cost an arm and a leg",
    meaning: "To be extremely expensive.",
    example: "Repairing that vintage sports car will cost an arm and a leg.",
    visual: "💸🏷️"
  },
  {
    idiom: "Once in a blue moon",
    meaning: "Something that happens very rarely.",
    example: "Living so far apart, we only see each other once in a blue moon.",
    visual: "🌕🔭"
  },
  {
    idiom: "Barking up the wrong tree",
    meaning: "Pursuing a mistaken line of thought or blaming the wrong person.",
    example: "If you think I took your charger, you're barking up the wrong tree.",
    visual: "🐕🌳"
  },
  {
    idiom: "Beat around the bush",
    meaning: "To avoid getting to the main point, usually out of hesitation.",
    example: "Stop beating around the bush and tell me what really happened.",
    visual: "🌿🗣️"
  },
  {
    idiom: "A blessing in disguise",
    meaning: "A misfortune that eventually results in something good.",
    example: "Missing that flight was a blessing in disguise because it was delayed for hours.",
    visual: "🎭🌟"
  },
  {
    idiom: "Call it a day",
    meaning: "To stop working on something for the rest of the day.",
    example: "We've been painting for six hours—let's call it a day.",
    visual: "🌅🛑"
  },
  {
    idiom: "Cut corners",
    meaning: "To do something quickly or cheaply by skipping important steps.",
    example: "The contractor cut corners on materials, and now the roof leaks.",
    visual: "✂️📐"
  },
  {
    idiom: "Get out of hand",
    meaning: "To become chaotic and impossible to control.",
    example: "The celebration quickly got out of hand when uninvited guests arrived.",
    visual: "🖐️🌪️"
  },
  {
    idiom: "Hit the sack",
    meaning: "To go to bed in order to sleep.",
    example: "I'm exhausted after that hike, so I'm going to hit the sack early.",
    visual: "🛏️💤"
  },
  {
    idiom: "Kill two birds with one stone",
    meaning: "To accomplish two different tasks with a single action.",
    example: "Cycling to work kills two birds with one stone: I save money and exercise.",
    visual: "🪨✌️"
  },
  {
    idiom: "Miss the boat",
    meaning: "To be too late to take advantage of an opportunity.",
    example: "The tickets sold out in ten minutes, so I completely missed the boat.",
    visual: "🚢🏃"
  },
  {
    idiom: "On the ball",
    meaning: "Alert, quick to understand, and handling responsibilities well.",
    example: "Our new project manager is really on the ball with client requests.",
    visual: "⚽⚡"
  },
  {
    idiom: "Pull someone's leg",
    meaning: "To tease or joke with someone playfully.",
    example: "Relax, I didn't really crash your car—I'm just pulling your leg!",
    visual: "🦵😜"
  },
  {
    idiom: "See eye to eye",
    meaning: "To agree completely with someone on a subject.",
    example: "We don't always see eye to eye on politics, but we respect each other.",
    visual: "👀🤝"
  },
  {
    idiom: "Sit on the fence",
    meaning: "To avoid making a decision or choosing a side in a dispute.",
    example: "You can't sit on the fence forever; eventually you have to vote.",
    visual: "🚧🤔"
  },
  {
    idiom: "The ball is in your court",
    meaning: "It is now your responsibility to take the next action or make a decision.",
    example: "I've sent over the contract, so the ball is in your court now.",
    visual: "🎾👉"
  },
  {
    idiom: "Through thick and thin",
    meaning: "Remaining loyal and supportive in both good times and bad times.",
    example: "True friends stand by you through thick and thin.",
    visual: "🧭❤️"
  },
  {
    idiom: "Time flies",
    meaning: "Time seems to pass remarkably quickly.",
    example: "I can't believe it's already December—how time flies!",
    visual: "⏰🕊️"
  },
  {
    idiom: "Weather the storm",
    meaning: "To survive a difficult period or crisis without lasting damage.",
    example: "The small business managed to weather the storm during the recession.",
    visual: "⛈️⚓"
  },
  {
    idiom: "Wrap your head around something",
    meaning: "To comprehend a complex or surprising idea.",
    example: "It took me a while to wrap my head around quantum physics.",
    visual: "🧠🌀"
  },
  {
    idiom: "Add fuel to the fire",
    meaning: "To say or do something that makes a bad situation even worse.",
    example: "Bringing up past arguments only added fuel to the fire.",
    visual: "⛽🔥"
  },
  {
    idiom: "Back to the drawing board",
    meaning: "To start planning something all over again after a previous attempt failed.",
    example: "The prototype failed the safety test, so it's back to the drawing board.",
    visual: "📋✏️"
  },
  {
    idiom: "Cry over spilled milk",
    meaning: "To waste time worrying about a past mistake that cannot be undone.",
    example: "The vase is already broken, so there's no use crying over spilled milk.",
    visual: "🥛😢"
  },
  {
    idiom: "Every cloud has a silver lining",
    meaning: "Every difficult or sad situation has a comforting or hopeful aspect.",
    example: "Losing that job led me to start my own company—every cloud has a silver lining.",
    visual: "☁️✨"
  },
  {
    idiom: "Jump on the bandwagon",
    meaning: "To adopt a popular trend or activity because many others are doing it.",
    example: "Everyone is buying sourdough starters, so I decided to jump on the bandwagon.",
    visual: "🎺🚌"
  },
  {
    idiom: "Keep your chin up",
    meaning: "To stay cheerful and optimistic during a tough situation.",
    example: "Keep your chin up—your next job interview is bound to go better.",
    visual: "🙂💪"
  },
  {
    idiom: "Steal someone's thunder",
    meaning: "To take attention or praise away from someone else's achievement.",
    example: "She announced her engagement at her sister's graduation, stealing her thunder.",
    visual: "⚡🎤"
  },
  {
    idiom: "A dime a dozen",
    meaning: "Very common and easy to find, therefore not especially valuable.",
    example: "Generic travel blogs are a dime a dozen these days.",
    visual: "🪙📦"
  },
  {
    idiom: "Actions speak louder than words",
    meaning: "What people do is more important and revealing than what they say.",
    example: "Don't just promise to help—actions speak louder than words.",
    visual: "🎬🗣️"
  },
  {
    idiom: "At the drop of a hat",
    meaning: "Immediately, willingly, and without hesitation.",
    example: "She's always ready to travel at the drop of a hat.",
    visual: "🎩⚡"
  },
  {
    idiom: "Bite off more than you can chew",
    meaning: "To take on a commitment or task that is too big to handle.",
    example: "Taking three full-time courses and two jobs was biting off more than I could chew.",
    visual: "🍔🏔️"
  },
  {
    idiom: "Break a leg",
    meaning: "Good luck, especially before a performance or show.",
    example: "You've rehearsed for months—go out there and break a leg!",
    visual: "🎭🍀"
  },
  {
    idiom: "By the skin of your teeth",
    meaning: "Barely succeeding or escaping danger by a narrow margin.",
    example: "We caught the last train by the skin of our teeth.",
    visual: "🦷⏱️"
  },
  {
    idiom: "Caught red-handed",
    meaning: "Discovered in the act of doing something wrong or illegal.",
    example: "He was caught red-handed taking cookies from the jar.",
    visual: "🖐️🚨"
  },
  {
    idiom: "Comparing apples and oranges",
    meaning: "Trying to compare two things that are fundamentally different.",
    example: "Rating a documentary like a sci-fi movie is comparing apples and oranges.",
    visual: "🍎🍊"
  },
  {
    idiom: "Cross that bridge when we come to it",
    meaning: "Deal with a problem only when it actually happens, not beforehand.",
    example: "We might not even get that offer yet, so let's cross that bridge when we come to it.",
    visual: "🌉⏳"
  },
  {
    idiom: "Curiosity killed the cat",
    meaning: "Being overly inquisitive or nosy can get you into trouble.",
    example: "Don't snoop through her private notes—curiosity killed the cat.",
    visual: "🐈🔍"
  },
  {
    idiom: "Devil's advocate",
    meaning: "Someone who argues an unpopular or opposing view just to test reasoning.",
    example: "Let me play devil's advocate for a second and challenge that assumption.",
    visual: "⚖️🗣️"
  },
  {
    idiom: "Don't put all your eggs in one basket",
    meaning: "Do not risk everything on a single plan or investment.",
    example: "Spread your savings across different funds instead of putting all your eggs in one basket.",
    visual: "🧺🥚"
  },
  {
    idiom: "Down to earth",
    meaning: "Practical, humble, and realistic rather than pretentious.",
    example: "Even as a bestselling author, she remains very down to earth.",
    visual: "🌱🙂"
  },
  {
    idiom: "Easier said than done",
    meaning: "Much more difficult to do in reality than it sounds.",
    example: "Quitting sugar sounds simple, but it's easier said than done.",
    visual: "💬🧗"
  },
  {
    idiom: "Elephant in the room",
    meaning: "An obvious problem or awkward truth that everyone avoids talking about.",
    example: "Nobody mentioned the declining sales, even though it was the elephant in the room.",
    visual: "🐘🚪"
  },
  {
    idiom: "Fit as a fiddle",
    meaning: "In very good physical health and energetic.",
    example: "My grandfather is eighty-two and still fit as a fiddle.",
    visual: "🎻💪"
  },
  {
    idiom: "Get cold feet",
    meaning: "Suddenly feel nervous or hesitant about an important decision or event.",
    example: "He almost canceled the trip because he got cold feet the night before.",
    visual: "🦶❄️"
  },
  {
    idiom: "Give someone the cold shoulder",
    meaning: "Intentionally act unfriendly or ignore someone.",
    example: "Ever since the argument, she's been giving him the cold shoulder.",
    visual: "❄️🙄"
  },
  {
    idiom: "Go the extra mile",
    meaning: "Make more effort than is expected or required.",
    example: "Great support staff always go the extra mile to solve tricky issues.",
    visual: "🏃‍♂️⭐"
  },
  {
    idiom: "Hang in there",
    meaning: "Stay strong and patient during a difficult time.",
    example: "Finals week is almost over—hang in there!",
    visual: "🪝💛"
  },
  {
    idiom: "Head over heels",
    meaning: "Deeply in love or completely swept off your feet.",
    example: "They met in Lisbon and fell head over heels within a week.",
    visual: "💘🌀"
  },
  {
    idiom: "In hot water",
    meaning: "In serious trouble or a difficult situation.",
    example: "He's in hot water with his manager for missing the client deadline.",
    visual: "♨️😰"
  },
  {
    idiom: "In the same boat",
    meaning: "Facing the exact same challenging situation as others.",
    example: "None of us studied for the pop quiz, so we're all in the same boat.",
    visual: "⛵👥"
  },
  {
    idiom: "It takes two to tango",
    meaning: "A situation or conflict involves two people and both share responsibility.",
    example: "It takes two to tango—both sides need to compromise.",
    visual: "💃🕺"
  },
  {
    idiom: "Jump to conclusions",
    meaning: "Make a hasty judgment without having all the facts.",
    example: "Don't jump to conclusions before reading the full report.",
    visual: "🦘🧩"
  },
  {
    idiom: "Keep an eye on",
    meaning: "Watch carefully or monitor something or someone.",
    example: "Could you keep an eye on the pasta while I answer the door?",
    visual: "👁️🍝"
  },
  {
    idiom: "Know the ropes",
    meaning: "Understand how a job, system, or routine works.",
    example: "After two weeks at the café, she already knows the ropes.",
    visual: "🪢🧭"
  },
  {
    idiom: "Leave no stone unturned",
    meaning: "Search thoroughly and try every possible method to find something.",
    example: "The detectives left no stone unturned in tracking down the missing clue.",
    visual: "🪨🔎"
  },
  {
    idiom: "Lend a hand",
    meaning: "Offer help or assistance to someone.",
    example: "Can you lend a hand moving these boxes upstairs?",
    visual: "🤝📦"
  },
  {
    idiom: "Look before you leap",
    meaning: "Think carefully about risks and consequences before taking action.",
    example: "Research the market first—always look before you leap.",
    visual: "👀🦘"
  },
  {
    idiom: "Make a long story short",
    meaning: "Summarize a detailed explanation briefly.",
    example: "To make a long story short, we missed the bus and walked home.",
    visual: "✂️📖"
  },
  {
    idiom: "No pain, no gain",
    meaning: "Achieving meaningful progress requires hard work and discomfort.",
    example: "Those early morning runs are tough, but no pain, no gain.",
    visual: "🏋️🏆"
  },
  {
    idiom: "Off the hook",
    meaning: "Escaped from blame, responsibility, or a difficult obligation.",
    example: "The storm canceled the outdoor event, so we're off the hook.",
    visual: "🪝😌"
  },
  {
    idiom: "On cloud nine",
    meaning: "Extremely happy, elated, or thrilled.",
    example: "She was on cloud nine after winning the scholarship.",
    visual: "☁️😄"
  },
  {
    idiom: "Out of the blue",
    meaning: "Suddenly, unexpectedly, and without warning.",
    example: "He called me out of the blue after five years of silence.",
    visual: "🌤️⚡"
  },
  {
    idiom: "Over the moon",
    meaning: "Very pleased and happy about something.",
    example: "They were over the moon when they adopted the puppy.",
    visual: "🌙😊"
  },
  {
    idiom: "Play it by ear",
    meaning: "Decide how to handle things as they happen instead of planning ahead.",
    example: "We don't have a strict itinerary—let's just play it by ear.",
    visual: "👂🎶"
  },
  {
    idiom: "Put something on ice",
    meaning: "Temporarily delay or pause a plan or project.",
    example: "We put the app redesign on ice until next quarter.",
    visual: "🧊⏸️"
  },
  {
    idiom: "Read between the lines",
    meaning: "Understand a hidden or implied meaning beyond the literal words.",
    example: "She said she was 'fine,' but reading between the lines, she seemed upset.",
    visual: "👓📄"
  },
  {
    idiom: "Ring a bell",
    meaning: "Sound familiar, even if you cannot recall the exact details.",
    example: "His name rings a bell, though I can't remember where we met.",
    visual: "🔔🤔"
  },
  {
    idiom: "Rule of thumb",
    meaning: "A practical, approximate guideline based on experience rather than strict law.",
    example: "As a rule of thumb, pack one outfit per day plus an extra shirt.",
    visual: "👍📏"
  },
  {
    idiom: "Saved by the bell",
    meaning: "Rescued from a difficult situation at the very last moment.",
    example: "The teacher hadn't called on me when the dismissal bell rang—saved by the bell!",
    visual: "🔔😅"
  },
  {
    idiom: "Shape up or ship out",
    meaning: "Improve your performance or behavior, or leave.",
    example: "After three warnings, it's time to shape up or ship out.",
    visual: "⚓⚠️"
  },
  {
    idiom: "Sit tight",
    meaning: "Wait patiently and stay put while something is resolved.",
    example: "Sit tight in the lobby—I'll be right back with your pass.",
    visual: "🪑⏳"
  },
  {
    idiom: "Speak of the devil",
    meaning: "Said when someone you were just talking about unexpectedly appears.",
    example: "We were just mentioning Maya—speak of the devil, here she comes!",
    visual: "👋👀"
  },
  {
    idiom: "Spill the tea",
    meaning: "Share juicy gossip, news, or the full story.",
    example: "Come sit down and spill the tea about what happened at the party.",
    visual: "🍵🗣️"
  },
  {
    idiom: "Stick to your guns",
    meaning: "Refuse to back down from your beliefs or position under pressure.",
    example: "Even when critics pushed back, she stuck to her guns on the design.",
    visual: "🛡️🎯"
  },
  {
    idiom: "Take a rain check",
    meaning: "Politely decline an invitation now with the hope of doing it later.",
    example: "I have to work late tonight, so can I take a rain check on dinner?",
    visual: "🌧️🎟️"
  },
  {
    idiom: "Take it with a grain of salt",
    meaning: "View a claim with skepticism and do not take it completely literally.",
    example: "Online rumors can be exaggerated, so take them with a grain of salt.",
    visual: "🧂🧐"
  },
  {
    idiom: "The best of both worlds",
    meaning: "Enjoying the advantages of two different things at the same time.",
    example: "Working remotely near the coast gives her the best of both worlds.",
    visual: "🌍✨"
  },
  {
    idiom: "Throw in the towel",
    meaning: "Give up or admit defeat after trying hard.",
    example: "After debugging for six hours, he nearly threw in the towel.",
    visual: "🏳️🥊"
  },
  {
    idiom: "Tip of the iceberg",
    meaning: "A small visible part of a much larger problem or situation.",
    example: "That minor login bug was just the tip of the iceberg.",
    visual: "🏔️❄️"
  },
  {
    idiom: "Up in the air",
    meaning: "Uncertain, undecided, or still being worked out.",
    example: "Our weekend camping plans are still up in the air due to the forecast.",
    visual: "🎈☁️"
  },
  {
    idiom: "Walk on eggshells",
    meaning: "Be extra careful not to upset or offend someone.",
    example: "Everyone was walking on eggshells around him before the big review.",
    visual: "🥚👣"
  },
  {
    idiom: "Water under the bridge",
    meaning: "Past disagreements or problems that are forgiven and no longer matter.",
    example: "We argued last year, but that's all water under the bridge now.",
    visual: "🌊🌉"
  },
  {
    idiom: "When pigs fly",
    meaning: "Something that will never happen.",
    example: "He'll clean his room on time when pigs fly.",
    visual: "🐷✈️"
  },
  {
    idiom: "Wipe the slate clean",
    meaning: "Start fresh and forget past mistakes or grudges.",
    example: "Let's wipe the slate clean and start the new semester right.",
    visual: "🧼📋"
  },
  {
    idiom: "Word of mouth",
    meaning: "Information or recommendations passed from person to person by talking.",
    example: "The small bakery grew mostly through word of mouth.",
    visual: "💬👥"
  },
  {
    idiom: "You can't judge a book by its cover",
    meaning: "Do not judge someone or something solely by outward appearance.",
    example: "The cafe looks tiny outside, but you can't judge a book by its cover.",
    visual: "📕👀"
  },
  {
    idiom: "A penny for your thoughts",
    meaning: "A friendly way to ask what someone is thinking about.",
    example: "You've been quiet for a while—a penny for your thoughts?",
    visual: "🪙💭"
  },
  {
    idiom: "Ballpark figure",
    meaning: "A rough estimate or approximate number.",
    example: "Give me a ballpark figure so I know roughly what the repair might cost.",
    visual: "⚾🔢"
  },
  {
    idiom: "Call it a night",
    meaning: "Decide to end an evening activity or outing and go home or to bed.",
    example: "It's past midnight, so let's call it a night.",
    visual: "🌙🛌"
  },
  {
    idiom: "Get the ball rolling",
    meaning: "Start a process, project, or activity.",
    example: "Let's review the outline today to get the ball rolling.",
    visual: "⚽▶️"
  },
  {
    idiom: "Hit the road",
    meaning: "Set out on a journey or leave a place.",
    example: "We need to hit the road by six to beat the highway traffic.",
    visual: "🛣️🚗"
  },
  {
    idiom: "In the long run",
    meaning: "Over a long period of time or eventually.",
    example: "Practicing daily pays off in the long run.",
    visual: "⏳📈"
  }
];

const DIFFICULTY_CONFIG = {
  easy: {
    label: "Easy",
    pointsPerCorrect: 10,
    masteryBonus: 100
  },
  hard: {
    label: "Hard",
    pointsPerCorrect: 25,
    masteryBonus: 250
  },
  impossible: {
    label: "Impossible",
    pointsPerCorrect: 50,
    masteryBonus: 500
  }
};

const STORAGE_KEY = "idioms_weekly_board_v1";

const GLOBAL_SERVERS = {
  "global-auto": {
    label: "Global Edge (Auto)",
    endpoints: [
      "https://cloudflare-dns.com/dns-query?name=example.com&type=A",
      "https://dns.google/resolve?name=example.com&type=A"
    ],
    fallbackMs: 24
  },
  "us-east": {
    label: "US East (Virginia)",
    endpoints: [
      "https://dns.google/resolve?name=cloudflare.com&type=A",
      "https://cloudflare-dns.com/dns-query?name=cloudflare.com&type=A"
    ],
    fallbackMs: 118
  },
  "eu-central": {
    label: "EU Central (Frankfurt)",
    endpoints: [
      "https://cloudflare-dns.com/dns-query?name=github.com&type=A",
      "https://dns.google/resolve?name=github.com&type=A"
    ],
    fallbackMs: 68
  },
  "me-south": {
    label: "Middle East (Riyadh / Cairo)",
    endpoints: [
      "https://dns.google/resolve?name=wikipedia.org&type=A",
      "https://cloudflare-dns.com/dns-query?name=wikipedia.org&type=A"
    ],
    fallbackMs: 36
  },
  "ap-east": {
    label: "Asia Pacific (Singapore)",
    endpoints: [
      "https://cloudflare-dns.com/dns-query?name=mozilla.org&type=A",
      "https://dns.google/resolve?name=mozilla.org&type=A"
    ],
    fallbackMs: 145
  }
};

const CARDS_PER_BATCH = 10;

const playerNameInput = document.getElementById("player-name-input");
const completionBadge = document.getElementById("completion-badge");
const studySection = document.getElementById("study-section");
const quizSection = document.getElementById("quiz-section");
const gridContainer = document.getElementById("idioms-grid");
const showIdiomsBtn = document.getElementById("show-idioms-btn");
const openQuizBtn = document.getElementById("open-quiz-btn");
const backToStudyBtn = document.getElementById("back-to-study-btn");
const batchIndicator = document.getElementById("batch-indicator");
const quizBatchLabel = document.getElementById("quiz-batch-label");

const diffButtons = document.querySelectorAll(".diff-btn");

const serverSelect = document.getElementById("server-select");
const serverPingEl = document.getElementById("server-ping");

const idiomModal = document.getElementById("idiom-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalEmoji = document.getElementById("modal-emoji");
const modalSvg = document.getElementById("modal-svg");
const modalIdiomTitle = document.getElementById("modal-idiom-title");
const modalMeaning = document.getElementById("modal-meaning");
const modalExample = document.getElementById("modal-example");
const modalServerTag = document.getElementById("modal-server-tag");

const quizForm = document.getElementById("quiz-form");
const mcqContainer = document.getElementById("mcq-container");
const completeContainer = document.getElementById("complete-container");
const gradeQuizBtn = document.getElementById("grade-quiz-btn");
const retryQuizBtn = document.getElementById("retry-quiz-btn");
const nextAfterQuizBtn = document.getElementById("next-after-quiz-btn");
const quizResult = document.getElementById("quiz-result");

const weekRangeLabel = document.getElementById("week-range-label");
const leaderboardTbody = document.getElementById("leaderboard-tbody");
const exportExcelBtn = document.getElementById("export-excel-btn");
const resetWeekBtn = document.getElementById("reset-week-btn");

let batches = [];
let currentBatchIndex = 0;
let activeQuizData = [];
let activeServerKey = "global-auto";
let lastLatencyMs = 24;
let selectedDifficulty = "easy";
let weeklyState = null;

function getWeekId(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function getWeekWindowText(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const fmt = (dt) =>
    dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `Week (${fmt(monday)} – ${fmt(sunday)})`;
}

function createDefaultWeeklyState(weekId) {
  return {
    weekId,
    playerName: "You",
    entries: [
      {
        name: "You",
        points: 0,
        difficulty: "easy",
        clearedBatches: [],
        isUser: true
      }
    ]
  };
}

function loadWeeklyState() {
  const currentWeekId = getWeekId();
  weekRangeLabel.textContent = getWeekWindowText();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.weekId === currentWeekId && Array.isArray(parsed.entries)) {
        return parsed;
      }
    }
  } catch (_) {}

  const fresh = createDefaultWeeklyState(currentWeekId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveWeeklyState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(weeklyState));
}

function getCurrentUserEntry() {
  let entry = weeklyState.entries.find((e) => e.isUser);
  if (!entry) {
    entry = {
      name: weeklyState.playerName || "You",
      points: 0,
      difficulty: selectedDifficulty,
      clearedBatches: [],
      isUser: true
    };
    weeklyState.entries.push(entry);
  }
  return entry;
}

function updateCompletionBadge() {
  const userEntry = getCurrentUserEntry();
  const count = userEntry.clearedBatches.length;
  const total = batches.length || 10;
  completionBadge.textContent =
    count >= total
      ? `SITE CLEARED! (${count}/${total} Batches)`
      : `Cleared: ${count} / ${total} Batches`;
}

function renderLeaderboard() {
  const sorted = [...weeklyState.entries].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.clearedBatches.length - a.clearedBatches.length;
  });

  leaderboardTbody.innerHTML = "";
  const totalBatches = batches.length || 10;

  sorted.forEach((entry, index) => {
    const rank = index + 1;
    const tr = document.createElement("tr");
    if (entry.isUser) {
      tr.classList.add("is-current-user");
    }

    const rankTd = document.createElement("td");
    const rankSpan = document.createElement("span");
    rankSpan.className = `rank-pill ${rank <= 3 ? `rank-${rank}` : ""}`;
    rankSpan.textContent = String(rank);
    rankTd.appendChild(rankSpan);

    const nameTd = document.createElement("td");
    nameTd.textContent = entry.name;

    const diffTd = document.createElement("td");
    const diffSpan = document.createElement("span");
    const diffKey = DIFFICULTY_CONFIG[entry.difficulty] ? entry.difficulty : "easy";
    diffSpan.className = `diff-tag diff-${diffKey}`;
    diffSpan.textContent = DIFFICULTY_CONFIG[diffKey].label;
    diffTd.appendChild(diffSpan);

    const batchesTd = document.createElement("td");
    batchesTd.textContent = `${entry.clearedBatches.length} / ${totalBatches}`;

    const pointsTd = document.createElement("td");
    pointsTd.textContent = `${entry.points} pts`;

    const statusTd = document.createElement("td");
    const statusSpan = document.createElement("span");
    if (entry.clearedBatches.length >= totalBatches) {
      statusSpan.className = "master-pill";
      statusSpan.textContent = "Site Master";
    } else {
      statusSpan.className = "progress-pill";
      statusSpan.textContent = "In Progress";
    }
    statusTd.appendChild(statusSpan);

    tr.append(rankTd, nameTd, diffTd, batchesTd, pointsTd, statusTd);
    leaderboardTbody.appendChild(tr);
  });

  updateCompletionBadge();
}

function escapeCsvField(value) {
  const str = String(value ?? "");
  const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function exportLeaderboardToExcel() {
  const sorted = [...weeklyState.entries].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.clearedBatches.length - a.clearedBatches.length;
  });

  const totalBatches = batches.length || 10;
  const headers = [
    "Rank",
    "Week",
    "Player",
    "Difficulty",
    "Batches Cleared",
    "Weekly Points",
    "Completion Status"
  ];

  const rows = sorted.map((entry, idx) => {
    const diffKey = DIFFICULTY_CONFIG[entry.difficulty] ? entry.difficulty : "easy";
    const status = entry.clearedBatches.length >= totalBatches ? "Site Master" : "In Progress";
    return [
      idx + 1,
      weeklyState.weekId,
      entry.name,
      DIFFICULTY_CONFIG[diffKey].label,
      `${entry.clearedBatches.length}/${totalBatches}`,
      entry.points,
      status
    ]
      .map(escapeCsvField)
      .join(",");
  });

  const csvContent = "\uFEFF" + [headers.map(escapeCsvField).join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `idioms-weekly-leaderboard-${weeklyState.weekId}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function handleNewWeekReset() {
  const currentId = getWeekId();
  const userEntry = getCurrentUserEntry();
  const currentName = userEntry.name;

  weeklyState = createDefaultWeeklyState(currentId);
  weeklyState.playerName = currentName;
  const resetUser = getCurrentUserEntry();
  resetUser.name = currentName;

  saveWeeklyState();
  renderLeaderboard();
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function measureServerLatency(serverKey) {
  const config = GLOBAL_SERVERS[serverKey] || GLOBAL_SERVERS["global-auto"];
  const start = performance.now();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1800);
    await fetch(config.endpoints[0], {
      signal: controller.signal,
      cache: "no-store",
      headers: { Accept: "application/dns-json" }
    });
    clearTimeout(timeoutId);
    const measured = Math.max(8, Math.round(performance.now() - start));
    lastLatencyMs = measured;
  } catch (_) {
    const jitter = Math.floor(Math.random() * 14) - 5;
    lastLatencyMs = Math.max(12, config.fallbackMs + jitter);
  }

  serverPingEl.textContent = `${lastLatencyMs} ms`;
}

function buildIllustrationSvg(item) {
  const glyphs = [...item.visual];
  const leftGlyph = glyphs[0] || "✨";
  const rightGlyph = glyphs[glyphs.length - 1] || "💡";

  return `
    <rect x="6" y="8" width="228" height="104" rx="18" fill="#ffffff" stroke="#c7d2fe" stroke-width="2" />
    <circle cx="66" cy="60" r="32" fill="#eef2ff" />
    <circle cx="174" cy="60" r="32" fill="#fef3c7" />
    <line x1="104" y1="60" x2="136" y2="60" stroke="#6366f1" stroke-width="3" stroke-dasharray="5 5" />
    <polygon points="136,54 146,60 136,66" fill="#6366f1" />
    <text x="66" y="71" text-anchor="middle" font-size="30">${leftGlyph}</text>
    <text x="174" y="71" text-anchor="middle" font-size="30">${rightGlyph}</text>
  `;
}

function openIdiomModal(item) {
  const serverInfo = GLOBAL_SERVERS[activeServerKey] || GLOBAL_SERVERS["global-auto"];
  modalEmoji.textContent = item.visual;
  modalSvg.innerHTML = buildIllustrationSvg(item);
  modalIdiomTitle.textContent = item.idiom;
  modalMeaning.textContent = item.meaning;
  modalExample.textContent = `"${item.example}"`;
  modalServerTag.textContent = `Node: ${serverInfo.label} • ${lastLatencyMs} ms`;

  idiomModal.classList.remove("hidden");
  closeModalBtn.focus();
}

function closeIdiomModal() {
  idiomModal.classList.add("hidden");
}

function buildUniqueBatches() {
  const shuffled = shuffleArray(IDIOMS);
  const totalBatches = Math.floor(shuffled.length / CARDS_PER_BATCH);
  const created = [];

  for (let i = 0; i < totalBatches; i++) {
    const start = i * CARDS_PER_BATCH;
    created.push(shuffled.slice(start, start + CARDS_PER_BATCH));
  }

  return created;
}

function createIdiomCard(item, index) {
  const card = document.createElement("article");
  card.className = "idiom-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${item.idiom} — click for definition and visual`);
  card.style.animationDelay = `${index * 40}ms`;

  const visual = document.createElement("div");
  visual.className = "idiom-visual";
  visual.setAttribute("aria-hidden", "true");
  visual.textContent = item.visual;

  const title = document.createElement("h2");
  title.className = "idiom-title";
  title.textContent = item.idiom;

  const meaning = document.createElement("p");
  meaning.className = "idiom-meaning";
  meaning.textContent = item.meaning;

  const example = document.createElement("p");
  example.className = "idiom-example";
  example.textContent = `"${item.example}"`;

  const hint = document.createElement("span");
  hint.className = "idiom-tap-hint";
  hint.textContent = "Click for full definition & picture";

  card.addEventListener("click", () => openIdiomModal(item));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openIdiomModal(item);
    }
  });

  card.append(visual, title, meaning, example, hint);
  return card;
}

function updateIndicator(batchNumber, totalBatches, seenCount, totalCount, finishedCycle) {
  if (finishedCycle) {
    batchIndicator.textContent = `All ${totalCount} idioms shown — reshuffled for a new round (Batch 1 / ${totalBatches})`;
  } else {
    batchIndicator.textContent = `Batch ${batchNumber} / ${totalBatches} (${seenCount} / ${totalCount} unique idioms shown)`;
  }
}

function showStudyView() {
  quizSection.classList.add("hidden");
  studySection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderBatch(batchItems, batchNumber, totalBatches, seenCount, finishedCycle = false) {
  showStudyView();
  gridContainer.innerHTML = "";

  const fragment = document.createDocumentFragment();
  batchItems.forEach((item, index) => {
    fragment.appendChild(createIdiomCard(item, index));
  });

  gridContainer.appendChild(fragment);
  updateIndicator(batchNumber, totalBatches, seenCount, IDIOMS.length, finishedCycle);
  measureServerLatency(activeServerKey);
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function maskIdiomInExample(example, idiom, difficulty) {
  if (difficulty === "impossible") {
    return "Complete this sentence with the matching idiom: ________";
  }

  const directRegex = new RegExp(escapeRegExp(idiom), "i");
  if (directRegex.test(example)) {
    return example.replace(directRegex, "________");
  }

  const words = idiom.split(" ");
  if (words.length >= 2) {
    const tailPhrase = words.slice(1).join(" ");
    const tailRegex = new RegExp(`\\b\\w+\\s+${escapeRegExp(tailPhrase)}`, "i");
    if (tailRegex.test(example)) {
      return example.replace(tailRegex, "________");
    }
  }

  return `${example} (________)`;
}

function pickTwoDistractors(correctItem, pool, field, difficulty) {
  const filtered = pool.filter((entry) => entry.idiom !== correctItem.idiom);
  if (difficulty === "impossible") {
    filtered.sort((a, b) => Math.abs(a[field].length - correctItem[field].length) - Math.abs(b[field].length - correctItem[field].length));
    return filtered.slice(0, 2).map((entry) => entry[field]);
  }
  return shuffleArray(filtered).slice(0, 2).map((entry) => entry[field]);
}

function generateQuizForBatch(batchItems, difficulty) {
  const shuffledForMcq = shuffleArray(batchItems).slice(0, 5);
  const usedIds = new Set(shuffledForMcq.map((item) => item.idiom));
  const remainingForComplete = shuffleArray(
    batchItems.filter((item) => !usedIds.has(item.idiom))
  );

  const mcqQuestions = shuffledForMcq.map((item, idx) => {
    const distractors = pickTwoDistractors(item, batchItems, "meaning", difficulty);
    const options = shuffleArray([item.meaning, ...distractors]);
    const prompt =
      difficulty === "impossible"
        ? `Select the exact definition (no hint): "${item.idiom}"`
        : `What does "${item.idiom}" mean?`;

    return {
      id: `mcq-${idx}`,
      type: "mcq",
      prompt,
      options,
      correctAnswer: item.meaning
    };
  });

  const completeQuestions = remainingForComplete.map((item, idx) => {
    const distractors = pickTwoDistractors(item, batchItems, "idiom", difficulty);
    const options = shuffleArray([item.idiom, ...distractors]);
    return {
      id: `comp-${idx}`,
      type: "complete",
      prompt: maskIdiomInExample(item.example, item.idiom, difficulty),
      options,
      correctAnswer: item.idiom
    };
  });

  return [...mcqQuestions, ...completeQuestions];
}

function renderQuestionCard(question, displayNumber) {
  const card = document.createElement("div");
  card.className = "question-card";
  card.dataset.questionId = question.id;

  const promptEl = document.createElement("p");
  promptEl.className = "question-prompt";

  if (question.type === "complete") {
    const parts = question.prompt.split("________");
    promptEl.append(document.createTextNode(`${displayNumber}. "`));
    parts.forEach((part, index) => {
      promptEl.append(document.createTextNode(part));
      if (index < parts.length - 1) {
        const blank = document.createElement("span");
        blank.className = "blank-slot";
        blank.textContent = "________";
        promptEl.append(blank);
      }
    });
    promptEl.append(document.createTextNode(`"`));
  } else {
    promptEl.textContent = `${displayNumber}. ${question.prompt}`;
  }

  const choicesGroup = document.createElement("div");
  choicesGroup.className = "choices-group";

  question.options.forEach((optionText) => {
    const label = document.createElement("label");
    label.className = "choice-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = question.id;
    radio.value = optionText;

    const span = document.createElement("span");
    span.textContent = optionText;

    label.append(radio, span);
    choicesGroup.appendChild(label);
  });

  const feedback = document.createElement("div");
  feedback.className = "question-feedback hidden";

  card.append(promptEl, choicesGroup, feedback);
  return card;
}

function openQuiz() {
  const currentBatch = batches[currentBatchIndex];
  activeQuizData = generateQuizForBatch(currentBatch, selectedDifficulty);

  const diffLabel = DIFFICULTY_CONFIG[selectedDifficulty].label;
  quizBatchLabel.textContent = `Batch ${currentBatchIndex + 1} / ${batches.length} • ${diffLabel}`;
  mcqContainer.innerHTML = "";
  completeContainer.innerHTML = "";

  const mcqList = activeQuizData.filter((q) => q.type === "mcq");
  const completeList = activeQuizData.filter((q) => q.type === "complete");

  mcqList.forEach((q, idx) => {
    mcqContainer.appendChild(renderQuestionCard(q, idx + 1));
  });

  completeList.forEach((q, idx) => {
    completeContainer.appendChild(renderQuestionCard(q, idx + 1));
  });

  quizResult.classList.add("hidden");
  quizResult.textContent = "";
  gradeQuizBtn.classList.remove("hidden");
  retryQuizBtn.classList.add("hidden");
  nextAfterQuizBtn.classList.add("hidden");

  studySection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleQuizSubmit(event) {
  event.preventDefault();

  let correctCount = 0;

  activeQuizData.forEach((question) => {
    const card = quizForm.querySelector(`[data-question-id="${question.id}"]`);
    const selectedInput = quizForm.querySelector(`input[name="${question.id}"]:checked`);
    const feedback = card.querySelector(".question-feedback");
    const allLabels = card.querySelectorAll(".choice-label");
    const allRadios = card.querySelectorAll('input[type="radio"]');

    allRadios.forEach((r) => {
      r.disabled = true;
    });

    const userAnswer = selectedInput ? selectedInput.value : null;
    const isCorrect = userAnswer === question.correctAnswer;

    allLabels.forEach((label) => {
      const radio = label.querySelector('input[type="radio"]');
      if (radio.value === question.correctAnswer) {
        label.classList.add("choice-correct");
      } else if (selectedInput && radio.value === userAnswer && !isCorrect) {
        label.classList.add("choice-wrong");
      }
    });

    card.classList.remove("is-correct", "is-wrong");
    feedback.classList.remove("hidden", "ok", "err");

    if (isCorrect) {
      correctCount += 1;
      card.classList.add("is-correct");
      feedback.classList.add("ok");
      feedback.textContent = "Correct!";
    } else {
      card.classList.add("is-wrong");
      feedback.classList.add("err");
      feedback.textContent = userAnswer
        ? `Incorrect. Correct answer: ${question.correctAnswer}`
        : `Not answered. Correct answer: ${question.correctAnswer}`;
    }
  });

  const diffCfg = DIFFICULTY_CONFIG[selectedDifficulty];
  let earnedPoints = correctCount * diffCfg.pointsPerCorrect;
  let bonusText = "";

  const userEntry = getCurrentUserEntry();
  userEntry.difficulty = selectedDifficulty;
  userEntry.name = playerNameInput.value.trim() || "You";

  if (correctCount === activeQuizData.length && !userEntry.clearedBatches.includes(currentBatchIndex)) {
    userEntry.clearedBatches.push(currentBatchIndex);
  }

  if (
    userEntry.clearedBatches.length >= batches.length &&
    !userEntry.masteryClaimed
  ) {
    userEntry.masteryClaimed = true;
    earnedPoints += diffCfg.masteryBonus;
    bonusText = ` + ${diffCfg.masteryBonus} Site Mastery Bonus!`;
  }

  userEntry.points += earnedPoints;
  saveWeeklyState();
  renderLeaderboard();

  quizResult.textContent = `Score: ${correctCount} / ${activeQuizData.length} (${diffCfg.label}) • Earned +${earnedPoints} pts${bonusText}`;
  quizResult.classList.remove("hidden");

  gradeQuizBtn.classList.add("hidden");
  retryQuizBtn.classList.remove("hidden");
  nextAfterQuizBtn.classList.remove("hidden");
}

function handleNextBatch() {
  if (batches.length === 0) {
    batches = buildUniqueBatches();
    currentBatchIndex = 0;
  }

  if (currentBatchIndex < batches.length - 1) {
    currentBatchIndex += 1;
    const seenCount = (currentBatchIndex + 1) * CARDS_PER_BATCH;
    renderBatch(batches[currentBatchIndex], currentBatchIndex + 1, batches.length, seenCount, false);
  } else {
    batches = buildUniqueBatches();
    currentBatchIndex = 0;
    renderBatch(batches[0], 1, batches.length, CARDS_PER_BATCH, true);
  }
}

diffButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedDifficulty = btn.dataset.diff;
    diffButtons.forEach((b) => b.classList.toggle("active", b === btn));
    if (!quizSection.classList.contains("hidden")) {
      openQuiz();
    }
  });
});

playerNameInput.addEventListener("input", () => {
  const userEntry = getCurrentUserEntry();
  const cleanName = playerNameInput.value.trim() || "You";
  userEntry.name = cleanName;
  weeklyState.playerName = cleanName;
  saveWeeklyState();
  renderLeaderboard();
});

serverSelect.addEventListener("change", (event) => {
  activeServerKey = event.target.value;
  measureServerLatency(activeServerKey);
});

closeModalBtn.addEventListener("click", closeIdiomModal);
idiomModal.addEventListener("click", (event) => {
  if (event.target === idiomModal) {
    closeIdiomModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !idiomModal.classList.contains("hidden")) {
    closeIdiomModal();
  }
});

exportExcelBtn.addEventListener("click", exportLeaderboardToExcel);
resetWeekBtn.addEventListener("click", handleNewWeekReset);

showIdiomsBtn.addEventListener("click", handleNextBatch);
openQuizBtn.addEventListener("click", openQuiz);
backToStudyBtn.addEventListener("click", showStudyView);
quizForm.addEventListener("submit", handleQuizSubmit);
retryQuizBtn.addEventListener("click", openQuiz);
nextAfterQuizBtn.addEventListener("click", handleNextBatch);

batches = buildUniqueBatches();
currentBatchIndex = 0;
weeklyState = loadWeeklyState();
playerNameInput.value = getCurrentUserEntry().name;
renderLeaderboard();
renderBatch(batches[0], 1, batches.length, CARDS_PER_BATCH, false);