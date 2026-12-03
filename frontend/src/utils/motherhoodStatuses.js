export const STATUSES = [
  {
    value: 'pregnant',
    label: 'Pregnant',
    blurb: 'Expecting and counting the days',
    message: 'Every kick is a hello. Ask anything, share anything, we are glad you are here.',
  },
  {
    value: 'new mother',
    label: 'New mother',
    blurb: 'Meeting my baby, learning as I go',
    message: 'Sleepless nights and tiny victories. You are doing better than you think.',
  },
  {
    value: 'experienced mother',
    label: 'Experienced mother',
    blurb: 'Been here, happy to help',
    message: 'Your stories and advice can steady another mother on a hard day. Thank you for sharing them.',
  },
  {
    value: 'mother of older kids community',
    label: 'Mother of older kids',
    blurb: 'School runs, teens and everything between',
    message: 'The seasons change and the questions grow up too. Come and swap stories with us.',
  },
  {
    value: 'angel mother',
    label: 'Angel mother',
    blurb: 'Carrying a child in my heart',
    message: 'Your love is real and your child matters. This is a gentle space, and you are not alone.',
  },
];

export const getStatus = (value) => STATUSES.find((s) => s.value === value);