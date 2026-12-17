export const personalFiveDayProgram = {
  id: 'repqora-personal-five-day',
  name: 'My 5-Day Training Split',
  description: 'Personal five-day training program.',
  durationWeeks: 8,

  days: [
    {
      id: 'day-1',
      day: 1,
      name: 'Back & Biceps',
      exercises: [
        'Lat pull down',
        'High row machine',
        'Pulley row',
        'Circular row',
        'Peck back',
        'Alternate bicep curls machine',
        'Hammer curls seated'
      ]
    },
    {
      id: 'day-2',
      day: 2,
      name: 'Legs',
      exercises: [
        'Leg extension',
        'Leg press quads',
        'Bulgarian split squat',
        'Hip thrust',
        'Leg curl seated',
        'Leg curl lying',
        'Standing calf raise'
      ]
    },
    {
      id: 'day-3',
      day: 3,
      name: 'Chest & Triceps',
      exercises: [
        'Vertical chest press',
        'Incline chest press machine',
        'Peck deck',
        'Panatta flies',
        'Side laterals dumbbells',
        'Dips machine',
        'Barbell push down'
      ]
    },
    {
      id: 'day-4',
      day: 4,
      name: 'Shoulders & Arms',
      exercises: [
        'Shoulder press machine',
        'Side laterals machine',
        'Face pulls',
        'Barbell bicep curls',
        'Rope hammer curls',
        'Rope tricep extension',
        'Overhead tricep extension machine'
      ]
    },
    {
      id: 'day-5',
      day: 5,
      name: 'Legs',
      exercises: [
        'Single leg extension',
        'Adductors',
        'Hack squat machine',
        'Abductors',
        'Single leg curl',
        'Goblet squat dumbbell',
        'Calf press'
      ]
    }
  ],

  defaults: {
    sets: 4,
    reps: [12, 10, 8, 6],
    restSeconds: 60
  }
};
