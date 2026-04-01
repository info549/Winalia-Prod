"use client";

import React, { useState } from 'react';
import { Zap, Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  isActive: boolean;
  conditions: string[];
}

interface AutomationRulesProps {
  rules?: AutomationRule[];
  onToggleRule?: (ruleId: string) => void;
  onDeleteRule?: (ruleId: string) => void;
}

export default function AutomationRules({ rules, onToggleRule, onDeleteRule }: AutomationRulesProps) {
  const [showNewRuleModal, setShowNewRuleModal] = useState(false);
  const [automationRules, setAutomationRules] = useState<AutomationRule[]>([
    {
      id: '1',
      name: 'Auto-assign billing tickets',
      trigger: 'New ticket created',
      action: 'Assign to Billing Team',
      isActive: true,
      conditions: ['Category is "billing"'],
    },
    {
      id: '2',
      name: 'Escalate urgent tickets',
      trigger: 'Priority changed to urgent',
      action: 'Notify management',
      isActive: true,
      conditions: ['Priority is "urgent"'],
    },
    {
      id: '3',
      name: 'Auto-tag refund requests',
      trigger: 'Message contains keyword',
      action: 'Add tag "refund"',
      isActive: false,
      conditions: ['Message contains "refund"'],
    },
    {
      id: '4',
      name: 'SLA breach notification',
      trigger: 'SLA deadline approaching',
      action: 'Send notification',
      isActive: true,
      conditions: ['Time remaining < 30 minutes'],
    },
  ]);

  const displayRules = rules || automationRules;

  const handleToggleRule = (ruleId: string) => {
    if (onToggleRule) {
      onToggleRule(ruleId);
    } else {
      setAutomationRules(automationRules.map(rule => 
        rule.id === ruleId ? { ...rule, isActive: !rule.isActive } : rule
      ));
    }
  };

  const handleDeleteRule = (ruleId: string) => {
    if (onDeleteRule) {
      onDeleteRule(ruleId);
    } else {
      setAutomationRules(automationRules.filter(rule => rule.id !== ruleId));
    }
  };

  const handleSaveRule = (name: string, trigger: string, action: string, conditions: string) => {
    const newRule: AutomationRule = {
      id: Date.now().toString(),
      name,
      trigger,
      action,
      isActive: true,
      conditions: [conditions],
    };
    setAutomationRules([...automationRules, newRule]);
    setShowNewRuleModal(false);
  };

  return (
    <>
      {showNewRuleModal && (
        <>
          <div 
            className="fixed inset-0 z-[999998] bg-black/50"
            onClick={() => setShowNewRuleModal(false)}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999999] w-full max-w-lg rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              New Automation Rule
            </h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleSaveRule(
                formData.get('name') as string,
                formData.get('trigger') as string,
                formData.get('action') as string,
                formData.get('conditions') as string
              );
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rule Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g., Auto-assign VIP tickets"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Trigger
                  </label>
                  <input
                    type="text"
                    name="trigger"
                    required
                    placeholder="e.g., New ticket created"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Action
                  </label>
                  <input
                    type="text"
                    name="action"
                    required
                    placeholder="e.g., Assign to VIP Team"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Conditions
                  </label>
                  <input
                    type="text"
                    name="conditions"
                    required
                    placeholder='e.g., Tag is "vip"'
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowNewRuleModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700"
                >
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </>
      )}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Automation Rules
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Configure automated actions for tickets
            </p>
          </div>
          <button 
            onClick={() => setShowNewRuleModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            New Rule
          </button>
        </div>

      <div className="space-y-3">
        {displayRules.map((rule) => (
          <div
            key={rule.id}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-lg ${rule.isActive ? 'bg-success-100 dark:bg-success-500/20' : 'bg-gray-200 dark:bg-gray-700'} flex items-center justify-center`}>
                    <Zap className={`w-5 h-5 ${rule.isActive ? 'text-success-600 dark:text-success-400' : 'text-gray-500'}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {rule.name}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {rule.trigger} → {rule.action}
                    </p>
                  </div>
                </div>
                <div className="ml-13">
                  <div className="flex flex-wrap gap-2">
                    {rule.conditions.map((condition, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-md bg-brand-100 dark:bg-brand-500/20 text-xs font-medium text-brand-600 dark:text-brand-400"
                      >
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => handleToggleRule(rule.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    rule.isActive
                      ? 'text-success-600 dark:text-success-400 hover:bg-success-50 dark:hover:bg-success-900/20'
                      : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  title={rule.isActive ? 'Disable rule' : 'Enable rule'}
                >
                  {rule.isActive ? (
                    <ToggleRight className="w-5 h-5" />
                  ) : (
                    <ToggleLeft className="w-5 h-5" />
                  )}
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Edit rule"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteRule(rule.id)}
                  className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-error-600 dark:text-error-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete rule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Active Rules</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {displayRules.filter(r => r.isActive).length} / {displayRules.length}
          </span>
        </div>
      </div>
      </div>
    </>
  );
}
