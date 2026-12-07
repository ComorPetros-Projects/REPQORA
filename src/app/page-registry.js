
export const pageRegistry = {
  dashboard: {
    title: 'Dashboard',
    load: () => import('../pages/dashboard/dashboard.js'),
    exports: ['renderDashboard', 'createDashboardPage', 'createDashboard']
  },

  workouts: {
    title: 'Workouts',
    load: () => import('../pages/workouts/active/active-workout.js'),
    exports: ['createActiveWorkout']
  },

  exercises: {
    title: 'Exercises',
    load: () => import('../pages/exercises/library/exercise-library.js'),
    exports: ['createExerciseLibrary']
  },

  planner: {
    title: 'Planner',
    load: () => import('../pages/planner/calendar/calendar.js'),
    exports: ['renderCalendar']
  },

  records: {
    title: 'Records',
    load: () => import('../pages/records/personal-records/personal-records.js'),
    exports: ['renderPersonalRecords', 'createPersonalRecords']
  },

  analytics: {
    title: 'Analytics',
    load: () => import('../pages/analytics/overview/overview.js'),
    exports: ['renderAnalyticsOverview', 'createAnalyticsOverview']
  },

  achievements: {
    title: 'Achievements',
    load: () => import('../pages/achievements/badges/badges.js'),
    exports: ['renderBadges', 'createBadges']
  },

  settings: {
    title: 'Settings',
    load: () => import('../pages/settings/appearance/appearance.js'),
    exports: ['renderAppearance', 'renderAppearanceSettings']
  }
};

export function getPageConfig(pageId) {
  return pageRegistry[pageId] || pageRegistry.dashboard;
}
