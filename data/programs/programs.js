
export const programs = [
  {
    id: 'push-pull-legs',
    name: 'Push Pull Legs',
    description: 'A six-day training split.',
    durationWeeks: 8,
    days: [
      { day: 1, name: 'Push', focus: ['Chest', 'Shoulders', 'Triceps'] },
      { day: 2, name: 'Pull', focus: ['Back', 'Biceps'] },
      { day: 3, name: 'Legs', focus: ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'] },
      { day: 4, name: 'Push', focus: ['Chest', 'Shoulders', 'Triceps'] },
      { day: 5, name: 'Pull', focus: ['Back', 'Biceps'] },
      { day: 6, name: 'Legs', focus: ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'] },
      { day: 7, name: 'Rest', focus: [] }
    ]
  },
  {
    id: 'upper-lower',
    name: 'Upper Lower',
    description: 'A four-day upper and lower body split.',
    durationWeeks: 8,
    days: [
      { day: 1, name: 'Upper', focus: ['Chest', 'Back', 'Shoulders', 'Arms'] },
      { day: 2, name: 'Lower', focus: ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'] },
      { day: 3, name: 'Rest', focus: [] },
      { day: 4, name: 'Upper', focus: ['Chest', 'Back', 'Shoulders', 'Arms'] },
      { day: 5, name: 'Lower', focus: ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'] },
      { day: 6, name: 'Rest', focus: [] },
      { day: 7, name: 'Rest', focus: [] }
    ]
  },
  {
    id: 'full-body',
    name: 'Full Body',
    description: 'A three-day full body training split.',
    durationWeeks: 8,
    days: [
      { day: 1, name: 'Full Body A', focus: ['Chest', 'Back', 'Legs'] },
      { day: 2, name: 'Rest', focus: [] },
      { day: 3, name: 'Full Body B', focus: ['Chest', 'Back', 'Legs'] },
      { day: 4, name: 'Rest', focus: [] },
      { day: 5, name: 'Full Body C', focus: ['Chest', 'Back', 'Legs'] },
      { day: 6, name: 'Rest', focus: [] },
      { day: 7, name: 'Rest', focus: [] }
    ]
  }
];

export function getProgramById(id) {
  return programs.find(program => program.id === id) || null;
}
