export interface SpinWheelReward {
  id: string;
  label: string;
  couponCode: string;
  /** Rupee value, shown in the top-bar wallet (rewards saved before this field existed don't have it) */
  amount?: number;
}

// Rewards stay between ₹2,500 and ₹10,000. Six segments, ordered small/large alternately so neighbouring
// slices never look alike. Mock data for the frontend-only Spin & Win feature — swap for an API response later.
export const SPIN_WHEEL_REWARDS: SpinWheelReward[] = [
  { id: "2500", label: "₹2,500", couponCode: "ECAMP2500", amount: 2500 },
  { id: "8000", label: "₹8,000", couponCode: "ECAMP8K", amount: 8000 },
  { id: "4000", label: "₹4,000", couponCode: "ECAMP4K", amount: 4000 },
  { id: "10000", label: "₹10,000", couponCode: "ECAMP10K", amount: 10000 },
  { id: "5000", label: "₹5,000", couponCode: "ECAMP5K", amount: 5000 },
  { id: "6500", label: "₹6,500", couponCode: "ECAMP6500", amount: 6500 },
];

/** The wheel's top prize */
export const MAX_SPIN_REWARD = Math.max(...SPIN_WHEEL_REWARDS.map((r) => r.amount ?? 0));

/**
 * The option on the current wheel this saved reward stands for, or null.
 * Older saved rewards have no `amount`, only a label like "₹5,000", so they're matched by that value.
 * Rewards from the earlier wheel that aren't on this one (₹15,000, ₹25,000 …) don't match: they count as no reward,
 * so the wallet shows ₹0 and the student gets one spin on the current wheel.
 */
export function currentReward(reward: SpinWheelReward | null | undefined): SpinWheelReward | null {
  if (!reward) return null;
  const value = typeof reward.amount === "number" ? reward.amount : Number(String(reward.label ?? "").replace(/[^\d]/g, ""));
  return SPIN_WHEEL_REWARDS.find((r) => r.amount === value) ?? null;
}

/** Rupee value of a reward, exactly as won on the wheel (0 if it isn't a current wheel option) */
export const rewardAmount = (reward: SpinWheelReward | null | undefined): number => currentReward(reward)?.amount ?? 0;

// Alternating segment palette — soft tints of the eCampus red and a warm peach,
// with darker label colours so the amounts stay easy to read.
export const SPIN_WHEEL_COLORS = {
  primary: "#fef2f2", // red-50
  accent: "#fff7ed", // orange-50
  ring: "#fecaca", // red-200, outer border + segment separators
  primaryText: "#b91c1c", // red-700
  accentText: "#c2410c", // orange-700
};
