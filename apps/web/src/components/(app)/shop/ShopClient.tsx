'use client';

import { useMemo, useState, useTransition } from 'react';
import { motion } from 'framer-motion';

import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { ShopGroup, ShopCategory, AvatarRarity, ShopItem } from '@/lib/(app)/shop/types';
import { fetchShopDataAction, purchaseItemAction, sendGiftAction } from '@/app/(app)/shop/actions';

import CategoryTab from './CategoryTab';
import BattlePassCard from './BattlePassCard';
import RotationCountdown from './RotationCountdown';
import AvatarCard from './AvatarCard';
import TeamAvatarCard from './TeamAvatarCard';
import NameColorCard from './NameColorCard';
import NameEffectCard from './NameEffectCard';
import DecorationCard from './DecorationCard';
import BoostCard from './BoostCard';
import TokenCard from './TokenCard';
import PurchaseConfirmationModal from './PurchaseConfirmationModal';
import GiftBoxModal from './GiftBoxModal';
import ShopSkeleton from './ShopSkeleton';
import ShopError from './ShopError';
import ShopEmpty from './ShopEmpty';

const SHOP_CATEGORIES: ShopCategory[] = ['All items', 'Cosmetics', 'Tokens', 'Stickers', 'Gameplay Boosts'];
const AVATAR_FILTER_OPTIONS: (AvatarRarity | 'All')[] = ['All', 'Legendary', 'Epic', 'Mythical'];

const BATTLE_PASS_PREVIEW_ITEMS = [
  { src: '/Avatars/Legendary/Drake.png', alt: 'Drake Avatar' },
  { src: '/Avatars/Epic/Ninja.png', alt: 'Ninja Avatar' },
  { src: '/Avatars/Legendary/Messi.png', alt: 'Messi Avatar' },
] as const;

type ShopClientProps = {
  initialGroups: ShopGroup[];
  initialBalance: number;
  initialError?: string;
  rotationEndsAt: string | null;
};

export default function ShopClient({ initialGroups, initialBalance, initialError, rotationEndsAt }: ShopClientProps) {
  const variants = useAccessibleVariants();
  const [isPending, startTransition] = useTransition();

  const [groups, setGroups] = useState<ShopGroup[]>(initialGroups);
  const [userBalance, setUserBalance] = useState(initialBalance);
  const [error, setError] = useState<string | undefined>(initialError);

  const [activeCategory, setActiveCategory] = useState<ShopCategory>('All items');
  const [avatarFilter, setAvatarFilter] = useState<AvatarRarity | 'All'>('All');
  const [avatarVisibleCount, setAvatarVisibleCount] = useState(20);

  const [purchaseModal, setPurchaseModal] = useState<{
    isOpen: boolean;
    item: ShopItem | null;
  }>({ isOpen: false, item: null });

  const [giftModal, setGiftModal] = useState<{
    isOpen: boolean;
    item: ShopItem | null;
  }>({ isOpen: false, item: null });

  const handleRetry = () => {
    startTransition(async () => {
      setError(undefined);
      const response = await fetchShopDataAction({ category: activeCategory });
      if (response.error) {
        setError(response.error);
      } else {
        setGroups(response.groups);
        setUserBalance(response.userBalance);
      }
    });
  };

  const handleCategoryChange = (category: ShopCategory) => {
    setActiveCategory(category);
    setAvatarFilter('All');
    setAvatarVisibleCount(20);

    startTransition(async () => {
      const response = await fetchShopDataAction({ category });
      if (response.error) {
        setError(response.error);
      } else {
        setGroups(response.groups);
        setUserBalance(response.userBalance);
        setError(undefined);
      }
    });
  };

  const handleAvatarFilterChange = (filter: AvatarRarity | 'All') => {
    setAvatarFilter(filter);
    setAvatarVisibleCount(20);
  };

  const filteredAvatarPool = useMemo(() => {
    const avatarGroup = groups.find((g) => g.title === 'Avatars');
    if (!avatarGroup) return [];
    if (avatarFilter === 'All') return avatarGroup.items;
    return avatarGroup.items.filter((item) => item.rarity === avatarFilter);
  }, [groups, avatarFilter]);

  const visibleAvatarItems = useMemo(
    () => filteredAvatarPool.slice(0, avatarVisibleCount),
    [filteredAvatarPool, avatarVisibleCount],
  );

  const hasMoreAvatars = avatarVisibleCount < filteredAvatarPool.length;

  const handleLoadMoreAvatars = () => {
    setAvatarVisibleCount((prev) => Math.min(prev + 20, filteredAvatarPool.length));
  };

  const groupsToRender = useMemo(
    () =>
      groups.map((group) =>
        group.title === 'Avatars'
          ? { ...group, items: visibleAvatarItems }
          : group,
      ),
    [groups, visibleAvatarItems],
  );

  const handleProductClick = (item: ShopItem) => {
    setPurchaseModal({ isOpen: true, item });
  };

  const handleClosePurchaseModal = () => {
    setPurchaseModal({ isOpen: false, item: null });
  };

  const handleGiftClick = (item: ShopItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setGiftModal({ isOpen: true, item });
  };

  const handleCloseGiftModal = () => {
    setGiftModal({ isOpen: false, item: null });
  };

  const handleConfirmPurchase = async (): Promise<{ success: boolean; message?: string }> => {
    if (!purchaseModal.item) {
      return { success: false, message: 'No item selected.' };
    }

    const result = await purchaseItemAction(purchaseModal.item.id);

    if (result.success && result.newBalance !== undefined) {
      setUserBalance(result.newBalance);
    }

    return result;
  };

  const handleConfirmGift = async (recipient: string): Promise<{ success: boolean; message?: string }> => {
    if (!giftModal.item) {
      return { success: false, message: 'No item selected.' };
    }

    const result = await sendGiftAction(giftModal.item.id, recipient);
    return result;
  };

  if (error && groups.length === 0) {
    return <ShopError message={error} onRetry={handleRetry} />;
  }

  if (isPending && groups.length === 0) {
    return <ShopSkeleton />;
  }

  const hasNoItems = groups.every((group) => group.items.length === 0);

  const handleRotationExpire = () => {
    // Refetch shop data when rotation expires
    handleRetry();
  };

  return (
    <div className="space-y-5 pb-14 sm:space-y-6">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(0)}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shop</h1>
          <p className="text-sm text-gray-600 dark:text-white/60">
            Redeem cosmetics, stickers, and boosts from the current rotation.
          </p>
        </div>

        {/* Rotation Countdown */}
        {rotationEndsAt && (
          <div className="sm:flex-1 sm:flex sm:justify-end">
            <RotationCountdown
              rotationEndsAt={rotationEndsAt}
              onExpire={handleRotationExpire}
              showHeader={false}
              showProgress={false}
              align="right"
              size="compact"
            />
          </div>
        )}
      </motion.section>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(2)}
      >
        <BattlePassCard
          previewItems={BATTLE_PASS_PREVIEW_ITEMS}
          price="7,49"
          rewardCount={25}
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="flex flex-wrap items-center gap-1.5"
      >
        {SHOP_CATEGORIES.map((category, index) => (
          <motion.div key={category} variants={variants.fadeInUp(index * 2)}>
            <CategoryTab
              category={category}
              isActive={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
            />
          </motion.div>
        ))}
      </motion.div>

      {error && groups.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-4"
        >
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </motion.div>
      )}

      {hasNoItems ? (
        <ShopEmpty message="No items available in this category." />
      ) : (
        <motion.section
          initial="hidden"
          animate="visible"
          variants={variants.staggerContainer}
          className="space-y-6"
        >
          {groupsToRender.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              variants={variants.fadeInUp(groupIndex * 2)}
              className="rounded-3xl border border-gray-200 bg-white p-3.5 shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0b0f1c] dark:to-[#070910]"
            >
              <div className="flex flex-col gap-0.5 border-b border-gray-200 pb-3 text-left dark:border-white/5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{group.title}</h3>
              </div>

              {group.title === 'Avatars' && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {AVATAR_FILTER_OPTIONS.map((option) => (
                    <CategoryTab
                      key={option}
                      category={option}
                      isActive={avatarFilter === option}
                      onClick={() => handleAvatarFilterChange(option)}
                    />
                  ))}
                  <span className="text-xs text-gray-500 dark:text-white/50">
                    Showing {visibleAvatarItems.length} of {filteredAvatarPool.length}
                  </span>
                </div>
              )}

              {group.items.length === 0 ? (
                <div className="py-8">
                  <ShopEmpty message={`No ${group.title.toLowerCase()} available.`} />
                </div>
              ) : (
                <>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
                    {group.items.map((item) => {
                      const isAvatarGroup = group.title === 'Avatars';
                      const isTeamAvatarGroup = group.title === 'Team Avatars';
                      const isNameColorGroup = group.title === 'Name Colors';
                      const isNameEffectGroup = group.title === 'Name Effects';
                      const isDecorationGroup = group.title === 'Decorations';

                      if (isNameColorGroup && item.colorHex) {
                        return (
                          <NameColorCard
                            key={item.id}
                            colorHex={item.colorHex}
                            price={item.priceCoins.toString()}
                            onClick={() => handleProductClick(item)}
                          />
                        );
                      }

                      if (isNameEffectGroup && item.effectType && item.effectColor) {
                        return (
                          <NameEffectCard
                            key={item.id}
                            effectName={item.effectType}
                            effectColor={item.effectColor}
                            price={item.priceCoins.toString()}
                            onClick={() => handleProductClick(item)}
                          />
                        );
                      }

                      if (isDecorationGroup && item.decorationVariant) {
                        return (
                          <DecorationCard
                            key={item.id}
                            name={item.title}
                            variant={item.decorationVariant}
                            price={item.priceCoins.toString()}
                            onClick={() => handleProductClick(item)}
                            onGiftClick={(e) => handleGiftClick(item, e)}
                          />
                        );
                      }

                      if (isAvatarGroup && item.rarity && item.imageUrl) {
                        return (
                          <AvatarCard
                            key={item.id}
                            name={item.title}
                            image={item.imageUrl}
                            rarity={item.rarity}
                            price={item.priceCoins.toString()}
                            onClick={() => handleProductClick(item)}
                            onGiftClick={(e) => handleGiftClick(item, e)}
                          />
                        );
                      }

                      if (isTeamAvatarGroup && item.imageUrl) {
                        return (
                          <TeamAvatarCard
                            key={item.id}
                            name={item.title}
                            image={item.imageUrl}
                            price={item.priceCoins.toString()}
                            onClick={() => handleProductClick(item)}
                            onGiftClick={(e) => handleGiftClick(item, e)}
                          />
                        );
                      }

                      if (group.title === 'Tokens' || group.title === 'Stickers') {
                        return (
                          <TokenCard
                            key={item.id}
                            name={item.title}
                            image={item.imageUrl}
                            price={item.priceCoins.toString()}
                            tag={item.tag}
                            onClick={() => handleProductClick(item)}
                            onGiftClick={(e) => handleGiftClick(item, e)}
                            isSoldOut={item.remainingQuantity === 0}
                          />
                        );
                      }

                      return (
                        <BoostCard
                          key={item.id}
                          name={item.title}
                          image={item.imageUrl}
                          price={item.priceCoins.toString()}
                          tag={item.tag}
                          onClick={() => handleProductClick(item)}
                          onGiftClick={(e) => handleGiftClick(item, e)}
                        />
                      );
                    })}
                  </div>

                  {group.title === 'Avatars' && hasMoreAvatars && (
                    <div className="mt-4 flex justify-center">
                      <button
                        type="button"
                        onClick={handleLoadMoreAvatars}
                        className="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700 transition-all duration-200 hover:scale-105 hover:border-gray-400 hover:text-gray-900 dark:border-white/15 dark:text-white/80 dark:hover:border-white/30 dark:hover:text-white sm:text-sm"
                        aria-label={`Show more avatars. Currently showing ${visibleAvatarItems.length} of ${filteredAvatarPool.length}`}
                      >
                        Show more
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          ))}
        </motion.section>
      )}

      <PurchaseConfirmationModal
        isOpen={purchaseModal.isOpen}
        onClose={handleClosePurchaseModal}
        onConfirm={handleConfirmPurchase}
        productName={purchaseModal.item?.title || ''}
        productImage={purchaseModal.item?.imageUrl}
        productPrice={purchaseModal.item?.priceCoins || 0}
        productType={purchaseModal.item?.type || 'item'}
      />

      <GiftBoxModal
        isOpen={giftModal.isOpen}
        onClose={handleCloseGiftModal}
        onConfirm={handleConfirmGift}
        productName={giftModal.item?.title || ''}
        productImage={giftModal.item?.imageUrl}
        productType={giftModal.item?.type || 'item'}
      />
    </div>
  );
}