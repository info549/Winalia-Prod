import { Shield, Users, Gamepad2, AlertTriangle, Target, Swords, Trophy } from 'lucide-react';

export interface GeneralRule {
  icon: typeof Shield;
  title: string;
  description: string;
  rules: string[];
  footer: string;
}

export interface MapRule {
  name: string;
  icon: typeof Shield;
  color: 'violet' | 'rose';
  mapCode?: string;
  mapCodes?: string[];
  rules: string[];
}

export const generalRules: GeneralRule[] = [
  {
    icon: Shield,
    title: 'Fair Play & Behavior',
    description: 'Winalia is a merit-based platform. All players must:',
    rules: [
      'Compete honestly — no cheating, scripting, or exploits.',
      'Respect others — no toxic, offensive, or abusive behavior.',
      'Use only one account — no account sharing or duplicates.',
      'Follow moderator instructions — failure to cooperate may lead to permanent bans.',
    ],
    footer: 'Winalia promotes a safe, competitive, and respectful environment for everyone.',
  },
  {
    icon: Users,
    title: 'Match Participation',
    description: 'To keep games fair for all:',
    rules: [
      'Players must join the lobby within 10 minutes of match start or they will forfeit.',
      'If a player goes AFK or disconnects, the game can be paused up to 10 minutes before continuing or forfeiting.',
      'Leaving a match early, being AFK too long, or using glitches leads to a round loss or ban.',
      'Players with wrong platform or name info have 5 minutes to fix it once Staff joins.',
      'Toxic behavior, false reports, or repeated violations will result in suspension.',
    ],
    footer: 'Consistent presence is key to earning trust, XP, and rank.',
  },
  {
    icon: Gamepad2,
    title: 'Match Setup & Game Rules',
    description: 'Before starting:',
    rules: [
      'Use correct game settings and regions.',
      'Both teams must agree on custom rules or special modes.',
      'Spectators are only allowed if everyone agrees.',
      'Do not kick opponents or modify the game unfairly.',
    ],
    footer: 'If settings are incorrect, fix them within 15 seconds. Otherwise, rounds still count.',
  },
  {
    icon: AlertTriangle,
    title: 'Disputes & Reporting',
    description: 'If something goes wrong:',
    rules: [
      'Always finish the round before reporting a rule break.',
      'Use the Report button on the match page right after the game.',
      'Provide clear evidence (screenshots, video, timestamps).',
      'Fake reports, unclear proof, or spam will lead to suspension.',
      'Only staff can cancel or replay matches.',
    ],
    footer: 'Moderation ensures Winalia stays fair. Use it responsibly.',
  },
];

export const mapRules: MapRule[] = [
  {
    name: 'Realistic',
    icon: Target,
    color: 'violet',
    mapCodes: [
      '1v1: 9854-1829-8735 (Winalia 1v1)',
      '2v2: 9854-1829-8736 (Winalia 2v2)',
      '3v3: 9854-1829-8737 (Winalia 3v3)',
      '4v4: 9854-1829-8738 (Winalia 4v4)',
    ],
    rules: [
      'Any replication or glitches (backup-bag, invisible-builds, shooting through walls) will result in a round loss or disqualification.',
      'If a player leaves after loss, the round must start over. Do not quit, respawning during a round is not allowed.',
      'Abide sure zone flows and Como Winds are available.',
    ],
  },
  {
    name: 'Zero Build Realistic',
    icon: Shield,
    color: 'rose',
    mapCode: '5224-4834-3943 (Fortnite AK Ranked)',
    rules: [
      'Only use the code ultra and execute in-map shotgun.',
      'Use full open shields, armor, bodies, or pick up grayed loot.',
      'Using footstep rules applies — respawning during a round results in a no-refund.',
      'If a player leaves after loss, the round must start over.',
    ],
  },
  {
    name: 'Zone Wars',
    icon: Gamepad2,
    color: 'violet',
    mapCode: '5224-4820-5848 (Clix ZoneWars)',
    rules: [
      'If a player leaves after loss, the round must start over.',
      'Allowed loot: Ultra AK, Gold Pump, Blue Minis, Blue Shield, and Rift Jar etc.',
      'If the wrong map is loaded, you may restart, but granted rounds still count.',
      'A round begins when a player enters the death-damage zone.',
      'SMG is allowed.',
    ],
  },
  {
    name: 'Boxfight',
    icon: Swords,
    color: 'rose',
    mapCode: '0432-6174-5942 (Clix Boxfight)',
    rules: [
      'The Pump Shotgun is declared by default.',
      'You may change the setup or use a different preset only if both teams agree.',
      'Respawning is allowed where a player is blocked.',
      'Glitches (Grapple builds, swallow bags, shooting through walls) = round loss or disqualification.',
      'If a player leaves after loss, the round must start over.',
      'Respawning without reason = automatic disqualification.',
    ],
  },
  {
    name: 'Kill Race',
    icon: Trophy,
    color: 'violet',
    mapCode: 'No map code required.',
    rules: [
      'Join a public duos match.',
      'Play a standard player match.',
      'The team with the most kills at the end wins. If tied, the team that survives longest wins.',
      'No direct targeting, stream sniping, or sabotaging — disqualification for all.',
    ],
  },
  {
    name: 'Zero Build Kill Race',
    icon: Target,
    color: 'rose',
    mapCode: 'No map code required.',
    rules: [
      'Play Duos or Squads in no-build mode.',
      'Start a full match.',
      'The team with the most kills at the end wins. If tied, the team that survives longest wins.',
      'No outside help, no AFK, no teaming = ban or loss.',
    ],
  },
];

// Helper to get map rules by game mode name
export function getMapRulesByGameMode(gameMode: string): MapRule | undefined {
  const normalizedMode = gameMode.toLowerCase();
  return mapRules.find(rule => normalizedMode.includes(rule.name.toLowerCase()));
}

// Helper to get default map code for a game mode
export function getMapCodeForMode(gameMode: string, teamSize?: string): string {
  const rule = getMapRulesByGameMode(gameMode);
  if (!rule) return '0000-0000-0000';
  
  if (rule.mapCodes && teamSize) {
    const matchingCode = rule.mapCodes.find(code => 
      code.toLowerCase().includes(teamSize.toLowerCase())
    );
    if (matchingCode) {
      // Extract just the code part (before the parenthesis)
      const match = matchingCode.match(/(\d{4}-\d{4}-\d{4})/);
      return match ? match[1] : rule.mapCodes[0].split(' ')[1] || '0000-0000-0000';
    }
    // Return first code
    const match = rule.mapCodes[0].match(/(\d{4}-\d{4}-\d{4})/);
    return match ? match[1] : '0000-0000-0000';
  }
  
  if (rule.mapCode) {
    const match = rule.mapCode.match(/(\d{4}-\d{4}-\d{4})/);
    return match ? match[1] : rule.mapCode;
  }
  
  return '0000-0000-0000';
}
