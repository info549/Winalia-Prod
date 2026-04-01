export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Winalia News' | 'Fortnite' | 'How to Play' | 'Ranked' | 'WinaMatch' | 'Gaming Trends' | 'Earn & Win';
  date: string;
  readTime: string;
  badge: string;
  accent: string;
  spotlight?: boolean;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'fortnite-midgame-breakdown',
    title: 'How pro duos dissect the Fortnite mid-game in WinaMatch',
    excerpt:
      'Break down rotations, surge timing, and surge tagging angles with the exact frameworks used on broadcast.',
    category: 'Fortnite',
    date: 'Nov 12, 2025',
    readTime: '8 min read',
    badge: 'Meta Breakdown',
    accent: 'from-[#a9d5ff] to-[#4f8dff]',
    spotlight: true,
    content: [
      'The mid-game is where nearly every Fortnite WinaMatch is won or lost. Past the early surge tags and before the chaotic end game, top duos establish win conditions by mapping two rotation paths in advance and banking on whichever zone pull materializes.',
      'Pro units evaluate terrain, elevation changes, and reboot van placements to judge whether an aggressive layer change is worth the risk. They also dedicate one player to surge-tracking while the other focuses on tarping, so shots are never taken blindly.',
      'Replicate the workflow by pre-building a surge checklist, assigning IGL responsibilities, and logging every failed rotate. Within a few scrim blocks, you will have the exact data needed to adjust materials and heal splits for the next cup.'
    ],
  },
  {
    slug: 'anti-sandbagging-rollout',
    title: 'Inside Winalia Labs: the anti-sandbagging rollout for Ranked',
    excerpt:
      'A behind-the-scenes look at fairness tooling, heat-map reviews, and community pilot programs.',
    category: 'Winalia News',
    date: 'Nov 9, 2025',
    readTime: '6 min read',
    badge: 'Platform Update',
    accent: 'from-[#a2efff] to-[#4ec4ff]',
    spotlight: true,
    content: [
      'Ranked integrity has been the number-one request since Winalia launched. The new anti-sandbagging system cross-references lobby MMR, sudden disengages, and duo queue history to detect intentional deranks before they ruin a split.',
      'During the pilot, we partnered with 40 teams who submitted scrim VODs to verify every false positive. Their feedback shaped the final heuristics and the confidence thresholds for suspensions.',
      'Expect transparent dashboards rolling out next month so every comp player can track their fair-play score, appeal flags, and review best practices for avoiding accidental penalties.'
    ],
  },
  {
    slug: 'ranked-climb-plan',
    title: 'From scouting to payout: building a Winalia Ranked climb plan',
    excerpt: 'Use duo sync drills, VOD scorecards, and recovery protocols to stay consistent each split.',
    category: 'Ranked',
    date: 'Nov 5, 2025',
    readTime: '7 min read',
    badge: 'Playbook',
    accent: 'from-[#d7d5ff] to-[#7c7aff]',
    content: [
      'Every ranked climb is a campaign. Treat it like one by assigning a weekly focus—mechanics, rotations, or mental—so your team is never improvising.',
      'Create a shared scoreboard template inside your VOD software and color-code mistakes you can fix within the next 24 hours versus issues that need a fresh practice block.',
      'Finally, write a recovery protocol. Two map losses in a row trigger a break, a walk-through, and a schedule check to keep morale high before the next push.'
    ],
  },
  {
    slug: 'fortnite-patch-32-10',
    title: 'Patch 32.10: mobility shake-ups and what they mean for cash cups',
    excerpt: 'Shockwave bows are gone, sprint fatigue is back—here is how to rebuild your plan.',
    category: 'Fortnite',
    date: 'Nov 4, 2025',
    readTime: '5 min read',
    badge: 'Patch Watch',
    accent: 'from-[#ffe1f3] to-[#ff9ecd]',
    content: [
      'Mobility nerfs always spike eliminations in the first week of a new patch. Without shockwave bows, smart duos stash extra launch pads and pre-build wooden highways on dead side to maintain tempo.',
      'Sprinting now consumes more stamina, so macro players are baiting opponents into over-rotating, then tagging them while they recover. Bring chiller traps or deployables to punish chasers who cannot stop moving.',
      'Use the “two-phase rotate”: a short hop to a mid layer followed by a glide to ultimate high. The extra pause keeps materials intact and reintroduces the vertical control that separates finalists from mid-lobby teams.'
    ],
  },
  {
    slug: 'winamatch-bankroll-guards',
    title: 'Five bankroll safeguards every WinaMatch grinder should use',
    excerpt: 'Sinking funds, tilt timers, and smart duo swaps keep your EV positive through long blocks.',
    category: 'WinaMatch',
    date: 'Nov 3, 2025',
    readTime: '6 min read',
    badge: 'Money Play',
    accent: 'from-[#ffe9c9] to-[#ffbe8e]',
    content: [
      'Think of your bankroll as three envelopes: entry fees, experiment budget, and profit reserve. Each has a max percentage to keep sessions controlled.',
      'Tilt timers reset your focus faster than any snack break. When you lose two matches in a row, trigger a ten-minute reset and move to a lower-stake lobby.',
      'Finally, rotate duos. Partner fatigue causes silent mistakes that snowball into expensive exits. Swap partners for a queue or two to keep communication crisp.'
    ],
  },
  {
    slug: 'creator-micro-coaching',
    title: 'Creator toolkit: why micro-coaching accelerates growth by 63%',
    excerpt: 'Earn & Win partners fuse analytics, 1:1 reviews, and subscriber perks for sustained revenue.',
    category: 'Earn & Win',
    date: 'Nov 1, 2025',
    readTime: '6 min read',
    badge: 'Creator Lab',
    accent: 'from-[#d7ffee] to-[#74f3c2]',
    content: [
      'Micro-coaching is the bridge between a casual community and an invested membership. Five-minute clips with timestamped feedback outperform hour-long VODs every time.',
      'Bundle the reviews with lightweight challenges—“win a game with only blue loot”—to keep retention high and to generate more footage for future lessons.',
      'Pair each coaching drop with an upsell: merch, bonus Discord roles, or early access to tournaments so your education flywheel funds itself.'
    ],
  },
  {
    slug: 'creative-drills-warmup',
    title: 'Warm-up routines: creative drills that sharpen mechanics in 20 minutes',
    excerpt: 'Slot these practice playlists into your pre-queue ritual to keep edits and aim razor sharp.',
    category: 'How to Play',
    date: 'Oct 31, 2025',
    readTime: '5 min read',
    badge: 'Skill Guide',
    accent: 'from-[#f4ebff] to-[#d0bfff]',
    content: [
      'Divide your warm-up into three blocks: peace control, reaction edits, and aim tracking. Each block gets exactly six minutes so you never skip steps before queueing.',
      'Creative playlists with built-in timers, like Raider464’s raindrop course, enforce discipline and let teammates sync their prep windows.',
      'Record the first two arenas after your warm-up. If mechanics look sloppy, repeat the routine until muscle memory kicks in—consistency beats novelty.'
    ],
  },
  {
    slug: 'gaming-trends-2026',
    title: 'Gaming trends: what crossover events mean for prize pools in 2026',
    excerpt: 'Brands are entering ranked ecosystems—here is how to prep your team for the shift.',
    category: 'Gaming Trends',
    date: 'Oct 29, 2025',
    readTime: '9 min read',
    badge: 'Market Watch',
    accent: 'from-[#b8f1ff] to-[#7ad8ff]',
    content: [
      'Crossover events between shooters, sports sims, and music labels are already booking half of next year’s stage calendar. Prize pools are increasing, but formats are becoming more tied to audience milestones.',
      'Teams that package their own audience data—average watch time, overlap with sponsor demographics—win invites faster than teams with pure leaderboard clout.',
      'Start documenting media kits now. Event organizers will expect ready-made decks, highlight reels, and community activations attached to every application.'
    ],
  },
  {
    slug: 'winamatch-economics',
    title: 'WinaMatch economics: balancing risk, rewards, and tilt control',
    excerpt: 'A data-backed look at when to double down versus reset during sprint events.',
    category: 'WinaMatch',
    date: 'Oct 26, 2025',
    readTime: '7 min read',
    badge: 'Strategy',
    accent: 'from-[#ffd5e3] to-[#ff91c1]',
    content: [
      'The best cash grinders track hourly EV the same way traders track candles. When profit per game dips below your average by 20%, it is time to re-evaluate loadouts or move to a softer playlist.',
      'Risk management also means banking streak bonuses before fatigue hits. Set an upper limit of consecutive matches before forcing a hydration and review break.',
      'Lastly, practice “future pacing”: decide what you will do with winnings before the event. Allocating funds ahead of time removes temptation to chase losses.'
    ],
  },
  {
    slug: 'nova-spotlight-pro-scrims',
    title: 'Community spotlight: Nova’s path from hobby lobby to pro scrims',
    excerpt: 'Tactical study groups, sponsor decks, and the habits that helped her unlock salaried play.',
    category: 'Earn & Win',
    date: 'Oct 25, 2025',
    readTime: '6 min read',
    badge: 'Spotlight',
    accent: 'from-[#ffe8d5] to-[#ffc999]',
    content: [
      'Nova’s rise started with a simple ritual: Wednesday film nights with aspiring competitors. Each session focused on a single mechanic, and everyone left with one adjustment to test.',
      'When her Discord crossed 5,000 members, she built a sponsor deck that showcased retention, merch conversions, and charity activations. That transparency helped her secure a monthly stipend from a peripheral brand.',
      'Her advice to new captains: collect testimonials from teammates, include them in your media kit, and always outline how brand partners can plug directly into your community challenges.'
    ],
  },
  {
    slug: 'watch-party-guide',
    title: 'How to host your first Winalia watch party with creator codes',
    excerpt: 'Engagement ladders, giveaway pacing, and overlays that drive conversions mid-stream.',
    category: 'How to Play',
    date: 'Oct 22, 2025',
    readTime: '5 min read',
    badge: 'Community Ops',
    accent: 'from-[#d8f2ff] to-[#9fd8ff]',
    content: [
      'Watch parties are retention machines when you treat them like mini productions. Outline a timeline, prep your overlays, and share the run of show with moderators to keep hype segments tight.',
      'Creator codes shine when you bake them into interactive goals: a merch giveaway once viewers hit a referral milestone, or a bonus lobby if everyone shares a highlight clip.',
      'Measure conversion by tagging each reward with a unique code. That data helps you negotiate better rates with sponsors and with Winalia’s own Earn & Win program.'
    ],
  },
  {
    slug: 'rank-resets-decoded',
    title: 'Rank resets decoded: preparing your trio for the next competitive split',
    excerpt: 'Sample calendars, review templates, and scouting tasks for the first seven days.',
    category: 'Ranked',
    date: 'Oct 20, 2025',
    readTime: '7 min read',
    badge: 'Rank Clinic',
    accent: 'from-[#cce8ff] to-[#85bfff]',
    content: [
      'The first week of a split sets the tone. We recommend a daily rhythm: day-one scouting, day-two mech review, day-three scrim block, repeat.',
      'Assign each teammate a focus—macro, comms, clutch. At the end of the week, rotate those roles so everyone understands the others’ workload.',
      'Keep a shared notion doc with clips, callout maps, and opponent tendencies. When the next reset hits, you will have a template ready to duplicate.'
    ],
  },
];