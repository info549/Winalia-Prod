'use client';

import { useState, useEffect } from 'react';
import { Calendar, Copy, Plus, Save, Trash2, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import type { ShopItemBase, ScheduledRotation, ActiveRotation, RotationItemConfig } from '@/types/shop';
import {
  getAllShopItems,
  getShopRotationData,
  saveScheduledRotation,
  deleteScheduledRotation,
  copyDayConfiguration,
  validateSchedule,
} from '@/lib/shop/shopRotationService';

export default function ShopSchedulerPage() {
  const [allItems, setAllItems] = useState<ShopItemBase[]>([]);
  const [schedule, setSchedule] = useState<ScheduledRotation[]>([]);
  const [activeRotation, setActiveRotation] = useState<ActiveRotation | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedItems, setSelectedItems] = useState<RotationItemConfig[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [items, rotationData] = await Promise.all([
        getAllShopItems(),
        getShopRotationData(),
      ]);
      setAllItems(items);
      setSchedule(rotationData.schedule);
      setActiveRotation(rotationData.activeRotation);
      
      // Select tomorrow by default
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      setSelectedDate(tomorrowStr);
      
      // Load tomorrow's items if they exist
      const tomorrowRotation = rotationData.schedule.find(r => r.date === tomorrowStr);
      if (tomorrowRotation) {
        setSelectedItems(tomorrowRotation.items);
      }
    } catch (error) {
      console.error('Failed to load shop data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateSelect = (date: string) => {
    if (isDirty) {
      if (!confirm('You have unsaved changes. Discard them?')) {
        return;
      }
    }
    
    setSelectedDate(date);
    const rotation = schedule.find(r => r.date === date);
    setSelectedItems(rotation?.items || []);
    setIsDirty(false);
  };

  const handleAddItem = (item: ShopItemBase) => {
    const newItem: RotationItemConfig = {
      itemId: item.id,
      priceCoins: item.defaultPriceCoins,
      priceCash: item.defaultPriceCash,
      quantity: item.defaultQuantity,
      remainingQuantity: item.defaultQuantity,
    };
    setSelectedItems([...selectedItems, newItem]);
    setIsDirty(true);
  };

  const handleRemoveItem = (itemId: string) => {
    setSelectedItems(selectedItems.filter(i => i.itemId !== itemId));
    setIsDirty(true);
  };

  const handleUpdateItem = (itemId: string, field: keyof RotationItemConfig, value: number) => {
    setSelectedItems(selectedItems.map(item => 
      item.itemId === itemId ? { ...item, [field]: value } : item
    ));
    setIsDirty(true);
  };

  const handleSave = async () => {
    if (!selectedDate) return;
    
    setSaving(true);
    try {
      await saveScheduledRotation(selectedDate, selectedItems);
      await loadData();
      setIsDirty(false);
    } catch (error) {
      console.error('Failed to save rotation:', error);
      alert('Failed to save rotation');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyDay = async (sourceDate: string) => {
    if (!selectedDate) return;
    
    try {
      await copyDayConfiguration(sourceDate, selectedDate);
      await loadData();
      const rotation = schedule.find(r => r.date === selectedDate);
      setSelectedItems(rotation?.items || []);
      setIsDirty(false);
    } catch (error) {
      console.error('Failed to copy configuration:', error);
      alert('Failed to copy configuration');
    }
  };

  const handleDeleteDay = async (date: string) => {
    if (!confirm(`Delete rotation for ${date}?`)) return;
    
    try {
      await deleteScheduledRotation(date);
      await loadData();
      if (date === selectedDate) {
        setSelectedItems([]);
      }
    } catch (error) {
      console.error('Failed to delete rotation:', error);
      alert('Failed to delete rotation');
    }
  };

  const validation = validateSchedule(schedule);
  const selectedRotation = schedule.find(r => r.date === selectedDate);

  // Generate next 14 days
  const dates: string[] = [];
  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-winalia-violet border-t-transparent mx-auto mb-4" />
          <p className="text-gray-600 dark:text-white/60">Loading shop scheduler...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shop Scheduler</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-white/60">
            Manage daily shop rotations and item lineups
          </p>
        </div>
        
        {/* Validation Status */}
        <div className="flex items-center gap-2">
          {validation.isValid ? (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="h-4 w-4" />
              Schedule Valid
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4" />
              {validation.errors.length} Issues
            </div>
          )}
        </div>
      </div>

      {/* Active Rotation Info */}
      {activeRotation && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-winalia-violet/10">
                <Clock className="h-5 w-5 text-winalia-violet" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Active Rotation</h3>
                <p className="text-sm text-gray-600 dark:text-white/60">
                  {activeRotation.items.length} items • Expires {new Date(activeRotation.expiresAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Calendar View */}
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
              <Calendar className="h-5 w-5" />
              Schedule Calendar
            </h3>
            
            <div className="space-y-2">
              {dates.map((date) => {
                const rotation = schedule.find(r => r.date === date);
                const isToday = date === new Date().toISOString().split('T')[0];
                const isSelected = date === selectedDate;
                const hasIssue = validation.errors.some(e => e.date === date);
                const hasWarning = validation.warnings.some(w => w.date === date);
                
                return (
                  <div
                    key={date}
                    onClick={() => handleDateSelect(date)}
                    className={`group flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-all ${
                      isSelected
                        ? 'border-winalia-violet bg-winalia-violet/10'
                        : 'border-gray-200 hover:border-winalia-violet/40 hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${isSelected ? 'text-winalia-violet' : 'text-gray-900 dark:text-white'}`}>
                          {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                        {isToday && (
                          <span className="rounded-full bg-winalia-rose px-2 py-0.5 text-[10px] font-bold text-white">
                            TODAY
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 dark:text-white/60">
                        {rotation ? `${rotation.items.length} items` : 'Not scheduled'}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {hasIssue && <AlertCircle className="h-4 w-4 text-red-500" />}
                      {!hasIssue && hasWarning && <AlertCircle className="h-4 w-4 text-amber-500" />}
                      {rotation && !hasIssue && !hasWarning && (
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                      )}
                      {rotation && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteDay(date);
                          }}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Day Editor */}
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Select a date'}
              </h3>
              
              {selectedDate && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSave}
                    disabled={!isDirty || saving}
                    className="flex items-center gap-2 rounded-lg bg-winalia-violet px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                </div>
              )}
            </div>

            {selectedDate && (
              <>
                {/* Selected Items */}
                <div className="mb-6 space-y-3">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Lineup ({selectedItems.length} items)
                  </h4>
                  
                  {selectedItems.length === 0 ? (
                    <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center dark:border-white/10">
                      <p className="text-sm text-gray-600 dark:text-white/60">
                        No items scheduled. Add items from the catalog below.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selectedItems.map((item) => {
                        const itemData = allItems.find(i => i.id === item.itemId);
                        if (!itemData) return null;
                        
                        return (
                          <div
                            key={item.itemId}
                            className="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 dark:text-white">{itemData.title}</p>
                              <p className="text-xs text-gray-600 dark:text-white/60">{itemData.type}</p>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <div>
                                <label className="text-xs text-gray-600 dark:text-white/60">Price (Coins)</label>
                                <input
                                  type="number"
                                  value={item.priceCoins}
                                  onChange={(e) => handleUpdateItem(item.itemId, 'priceCoins', parseInt(e.target.value))}
                                  className="w-24 rounded border border-gray-300 bg-white px-2 py-1 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white"
                                />
                              </div>
                              
                              {item.priceCash !== undefined && (
                                <div>
                                  <label className="text-xs text-gray-600 dark:text-white/60">Price (Cash)</label>
                                  <input
                                    type="number"
                                    step="0.01"
                                    value={item.priceCash}
                                    onChange={(e) => handleUpdateItem(item.itemId, 'priceCash', parseFloat(e.target.value))}
                                    className="w-24 rounded border border-gray-300 bg-white px-2 py-1 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white"
                                  />
                                </div>
                              )}
                              
                              <div>
                                <label className="text-xs text-gray-600 dark:text-white/60">Quantity</label>
                                <input
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => handleUpdateItem(item.itemId, 'quantity', parseInt(e.target.value))}
                                  className="w-20 rounded border border-gray-300 bg-white px-2 py-1 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white"
                                />
                              </div>
                              
                              <button
                                onClick={() => handleRemoveItem(item.itemId)}
                                className="rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Item Catalog */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                    Available Items
                  </h4>
                  
                  <div className="grid max-h-96 gap-2 overflow-y-auto sm:grid-cols-2">
                    {allItems.map((item) => {
                      const isAdded = selectedItems.some(i => i.itemId === item.id);
                      
                      return (
                        <button
                          key={item.id}
                          onClick={() => !isAdded && handleAddItem(item)}
                          disabled={isAdded}
                          className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                            isAdded
                              ? 'border-gray-200 bg-gray-100 opacity-50 dark:border-white/10 dark:bg-white/5'
                              : 'border-gray-200 hover:border-winalia-violet hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/5'
                          }`}
                        >
                          <Plus className={`h-4 w-4 ${isAdded ? 'text-gray-400' : 'text-winalia-violet'}`} />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                            <p className="text-xs text-gray-600 dark:text-white/60">
                              {item.defaultPriceCoins} coins • {item.defaultQuantity} qty
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}