
import { getRecord, saveRecord } from '../database/database.js';

const SCHEDULE_KEY = 'workout-schedule';

export async function getWorkoutSchedule() {
  const record = await getRecord('settings', SCHEDULE_KEY);

  return record?.value || {};
}

export async function saveWorkoutSchedule(schedule) {
  if (!schedule || typeof schedule !== 'object' || Array.isArray(schedule)) {
    throw new Error('A valid workout schedule is required.');
  }

  await saveRecord('settings', {
    key: SCHEDULE_KEY,
    value: schedule
  });

  return schedule;
}

export async function updateScheduleDay(day, workout) {
  if (!day) {
    throw new Error('A day is required.');
  }

  const currentSchedule = await getWorkoutSchedule();

  const updatedSchedule = {
    ...currentSchedule,
    [day]: workout
  };

  await saveWorkoutSchedule(updatedSchedule);

  return updatedSchedule;
}
