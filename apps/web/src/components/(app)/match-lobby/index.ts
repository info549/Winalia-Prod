/**
 * Centralized exports for match-lobby components
 * This allows for cleaner imports: import { TeamPanel, MatchStatePanel } from '@/components/(app)/match-lobby'
 */

// Main UI Components (Panels)
export { default as TeamPanel } from './panels/TeamPanel';
export type { TeamPanelProps } from './panels/TeamPanel';

export { default as MatchStatePanel } from './panels/MatchStatePanel';
export type { MatchStatePanelProps } from './panels/MatchStatePanel';

export { default as ActionButtons } from './panels/ActionButtons';
export type { ActionButtonsProps } from './panels/ActionButtons';

export { default as ProgressIndicators } from './panels/ProgressIndicators';
export type { ProgressIndicatorsProps } from './panels/ProgressIndicators';

export { default as VictoryDefeatSection } from './panels/VictoryDefeatSection';
export type { VictoryDefeatSectionProps } from './panels/VictoryDefeatSection';

export { default as MatchChatPanel } from './panels/MatchChatPanel';
export type { MatchChatPanelProps } from './panels/MatchChatPanel';

// Modal Components
export { default as ModalShell } from './modal/ModalShell';
export type { ModalShellProps } from './modal/ModalShell';

export { default as VictoryModal } from './modal/VictoryModal';
export type { VictoryModalProps } from './modal/VictoryModal';

export { default as DefeatModal } from './modal/DefeatModal';
export type { DefeatModalProps } from './modal/DefeatModal';

export { default as RankedDefeatModal } from './modal/RankedDefeatModal';
export type { RankedDefeatModalProps } from './modal/RankedDefeatModal';

export { default as RankedVictoryModal } from './modal/RankedVictoryModal';
export type { RankedVictoryModalProps } from './modal/RankedVictoryModal';

export { default as EvidenceModal } from './modal/EvidenceModal';
export type { EvidenceModalProps } from './modal/EvidenceModal';

export { default as RulesModal } from './modal/RulesModal';
export type { RulesModalProps } from './modal/RulesModal';

export { default as RevealOpponentModal } from './modal/RevealOpponentModal';
export type { RevealOpponentModalProps } from './modal/RevealOpponentModal';

// Sidebar Components
export { default as MatchInfoCard } from './sidebar/MatchInfoCard';
export type { MatchInfoCardProps } from './sidebar/MatchInfoCard';

export { default as MapCodeCard } from './sidebar/MapCodeCard';
export type { MapCodeCardProps } from './sidebar/MapCodeCard';

export { default as RulesSupportCard } from './sidebar/RulesSupportCard';
export type { RulesSupportCardProps } from './sidebar/RulesSupportCard';

export { default as VictoryNotificationCard } from './sidebar/VictoryNotificationCard';
export type { VictoryNotificationCardProps } from './sidebar/VictoryNotificationCard';

// Shared Components
export { default as ProgressStepper } from './shared/ProgressStepper';
export type { ProgressStepperProps, ProgressStep } from './shared/ProgressStepper';

export { default as MatchTimer } from './shared/MatchTimer';
export type { MatchTimerProps } from './shared/MatchTimer';

// Re-export types, utilities, hooks, and handlers
export * from './types';
export * from './utils';
export * from './hooks';
export * from './handlers';