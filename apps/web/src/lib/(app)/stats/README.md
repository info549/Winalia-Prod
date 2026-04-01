# Profile Stats Backend Implementation

## Overview
Complete backend logic layer for the profile/stats system with real Supabase integration and comprehensive statistics tracking.

## Architecture

### Database Tables
- **`profiles`** - Main user profile with aggregated stats
- **`profile_statistics`** - Daily detailed statistics tracking
- **`user_inventory`** - For reset stats tokens

### API Routes

#### `GET /api/profile/[userId]/stats`
Fetches user's complete profile statistics.

**Response:**
```json
{
  "stats": {
    "overview": {
      "matchesPlayed": 342,
      "wins": 198,
      "winRate": 57.9,
      "avgKills": 8.5,
      "totalKills": 2907,
      "currentStreak": 5
    },
    "ranks": {
      "current": "Diamond",
      "peak": "Elite",
      "points": 2450
    },
    "recentPerformance": [
      {
        "match": "Match #123",
        "result": "Win",
        "kills": 12,
        "date": "Today"
      }
    ]
  }
}
```

#### `POST /api/stats/update`
Updates user statistics after a match completes.

**Request:**
```json
{
  "matchResult": "win|loss",
  "kills": 12,
  "earnings": 25.50,
  "experienceGained": 420
}
```

**Response:**
```json
{
  "success": true,
  "message": "Stats updated successfully",
  "data": {
    "matchResult": "win",
    "kills": 12,
    "earnings": 25.50,
    "experienceGained": 420
  }
}
```

#### `POST /api/stats/reset`
Resets all user statistics (requires reset stats token).

**Response:**
```json
{
  "success": true,
  "message": "All statistics have been reset successfully",
  "data": {
    "resetAt": "2026-01-20T10:00:00Z",
    "tokenUsed": "Reset Stats"
  }
}
```

### Services

#### `getProfileStats(userId, cookieStore?)`
Fetches comprehensive user statistics from database.

#### `updateMatchStats(userId, matchResult, kills, earnings, experienceGained, cookieStore?)`
Updates statistics after match completion.

#### `resetUserStats(userId)`
Resets all user statistics to initial values.

### Utility Functions

#### `getRankProgression(userId)`
Returns current level, XP progress, and next rank information.

```typescript
{
  currentLevel: 25,
  currentXP: 24500,
  xpForNextLevel: 25000,
  xpProgress: 4500,
  xpNeeded: 5000,
  progressPercentage: 90.0,
  currentRank: "Diamond",
  nextRank: "Elite"
}
```

#### `getLeaderboardStats(limit)`
Returns top players by earnings.

```typescript
[
  {
    rank: 1,
    userId: "uuid",
    username: "ProPlayer",
    displayName: "Pro Player",
    avatarUrl: "/avatars/pro.png",
    totalMatches: 500,
    winRate: 75.0,
    totalEarnings: 5000.00,
    level: 50,
    rankName: "Elite"
  }
]
```

#### `getUserGlobalRanking(userId)`
Returns user's global rank and percentile.

```typescript
{
  rank: 1250,
  totalUsers: 10000,
  percentile: 87.5
}
```

### React Hooks

#### `useProfileStats(userId)`
React hook for fetching profile stats with TanStack Query.

```tsx
const { stats, isLoading, error, refresh } = useProfileStats(userId);
```

#### `useRankProgression(userId)`
React hook for rank progression information.

```tsx
const { rankProgression, isLoading } = useRankProgression(userId);
```

#### `useLeaderboard(limit)`
React hook for leaderboard data.

```tsx
const { leaderboard, isLoading } = useLeaderboard(100);
```

#### `useUserGlobalRanking(userId)`
React hook for user's global ranking.

```tsx
const { globalRanking, isLoading } = useUserGlobalRanking(userId);
```

### Stat Tracking System

#### Daily Statistics
The system tracks daily statistics in `profile_statistics`:

```sql
CREATE TABLE profile_statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  stat_date DATE NOT NULL,
  matches_played INTEGER DEFAULT 0,
  matches_won INTEGER DEFAULT 0,
  matches_lost INTEGER DEFAULT 0,
  earnings DECIMAL(10,2) DEFAULT 0.00,
  experience_gained INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  best_streak INTEGER DEFAULT 0,
  UNIQUE(user_id, stat_date)
);
```

#### Aggregated Profile Stats
Main profile table keeps aggregated totals:

```sql
profiles table:
- total_matches
- win_rate  
- total_earnings
- experience_points
- level
```

### Rank System

#### Rank Tiers
- **Bronze**: Level 1-9
- **Silver**: Level 10-19
- **Gold**: Level 20-29
- **Platinum**: Level 30-39
- **Diamond**: Level 40-49
- **Elite**: Level 50+

#### XP System
- **1000 XP per level**
- **XP earned from matches**
- **Bonus XP from achievements**
- **Level progression tracked**

### Features

#### ✅ Real-time Stats
- Live data from Supabase
- Automatic aggregation
- Performance optimized

#### ✅ Match Integration
- Automatic stat updates
- Streak tracking
- XP and earnings calculation

#### ✅ Rank Progression
- Level-based ranking
- XP progress bars
- Next rank preview

#### ✅ Leaderboard
- Global rankings
- Percentile calculations
- Top player showcase

#### ✅ Stats Reset
- Token-based reset system
- Complete stat wipe
- Inventory integration

#### ✅ Performance Tracking
- Recent match history
- Win/loss ratios
- Kill statistics
- Earnings tracking

### Integration Points

#### Match Completion
```typescript
// When match completes
await updateMatchStats(
  userId,
  matchResult, // 'win' | 'loss'
  kills,
  earnings,
  experienceGained
);
```

#### Battle Pass Integration
```typescript
// XP from battle pass contributes to level progression
const newLevel = Math.floor((currentXP + battlePassXP) / 1000) + 1;
```

#### Tournament Results
```typescript
// Tournament wins add bonus XP and earnings
await updateMatchStats(userId, 'win', tournamentKills, prizeMoney, bonusXP);
```

### Usage Examples

#### Frontend Component
```tsx
function StatsDisplay({ userId }) {
  const { stats, isLoading } = useProfileStats(userId);
  const { rankProgression } = useRankProgression(userId);
  
  if (isLoading) return <StatsSkeleton />;
  
  return (
    <div>
      <h2>Statistics Overview</h2>
      <div>Matches: {stats.overview.matchesPlayed}</div>
      <div>Win Rate: {stats.overview.winRate}%</div>
      <div>Current Streak: {stats.overview.currentStreak}</div>
      
      <h3>Rank Progress</h3>
      <div>Level {rankProgression.currentLevel} - {rankProgression.currentRank}</div>
      <div>XP: {rankProgression.xpProgress}/{rankProgression.xpNeeded}</div>
      <ProgressBar value={rankProgression.progressPercentage} />
    </div>
  );
}
```

#### Match Update
```typescript
// Server-side after match completion
const result = await updateMatchStats(
  match.winnerId,
  'win',
  match.winnerKills,
  match.prizeMoney,
  match.xpGained
);

if (result.success) {
  console.log('Stats updated successfully');
}
```

#### Stats Reset
```typescript
// Client-side reset stats
const response = await fetch('/api/stats/reset', {
  method: 'POST'
});

if (response.ok) {
  console.log('Stats reset successfully');
  // Refresh stats display
  refreshStats();
}
```

### Performance

#### Database Optimization
- **Indexes** on user_id and stat_date
- **Aggregated queries** for performance
- **Caching** with TanStack Query
- **Efficient joins** for related data

#### Caching Strategy
- **5-minute cache** for user stats
- **10-minute cache** for leaderboard
- **Automatic invalidation** on updates
- **Optimistic updates** for better UX

### Security

#### RLS Policies
- Users can only view their own stats
- Public profile stats visibility
- Admin access to all stats

#### Validation
- Match result validation
- Kill count verification
- Earnings range checking
- XP calculation validation

### Testing

#### API Testing
```bash
# Get user stats
curl -X GET http://localhost:3000/api/profile/user-id/stats

# Update match stats
curl -X POST http://localhost:3000/api/stats/update \
  -H "Content-Type: application/json" \
  -d '{"matchResult": "win", "kills": 12, "earnings": 25.50, "experienceGained": 420}'

# Reset stats (requires token)
curl -X POST http://localhost:3000/api/stats/reset
```

#### Integration Testing
- Match completion flow
- Stats calculation accuracy
- Rank progression testing
- Leaderboard positioning

This implementation provides a complete, production-ready stats system with real database integration, comprehensive tracking, rank progression, and leaderboard functionality.
