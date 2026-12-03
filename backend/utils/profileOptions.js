
// Available motherhood stages
const STAGES = [
  'expecting',
  'breastfeeding',
  'raising-little-ones',
  'beyond-breastfeeding',
];

// Legacy motherhood statuses for compatibility
const LEGACY_STATUSES = [
  'pregnant',
  'new mother',
  'experienced mother',
  'mother of older kids community',
  'angel mother',
  'breastfeeding',
  'mother',
];

// Available feeding methods
const FEEDING_METHODS = [
  'exclusive-breastfeeding',
  'combination-feeding',
  'pumping',
  'formula-feeding',
  'not-applicable',
];

// Children's age ranges
const AGE_RANGES = [
  '0-6-months',
  '6-12-months',
  '1-2-years',
  '3-5-years',
  '6-12-years',
  '13-plus-years',
];

// Topics mothers can select as interests
const INTERESTS = [
  'pregnancy',
  'birth-preparation',
  'breastfeeding',
  'pumping-and-milk-storage',
  'baby-care',
  'baby-development',
  'baby-nutrition',
  'postpartum-recovery',
  'maternal-wellness',
  'mental-wellness',
  'self-care',
  'weaning',
  'parenting',
  'family-life',
  'returning-to-work',
  'child-development',
  'motherhood-support',
];

// Types of support mothers are looking for
const SUPPORT_PREFERENCES = [
  'connect-with-mothers',
  'educational-resources',
  'advice-and-encouragement',
  'share-experiences',
  'community-discussions',
  'workshops-and-events',
];

module.exports = {
  STAGES,
  LEGACY_STATUSES,
  FEEDING_METHODS,
  AGE_RANGES,
  INTERESTS,
  SUPPORT_PREFERENCES,
};
