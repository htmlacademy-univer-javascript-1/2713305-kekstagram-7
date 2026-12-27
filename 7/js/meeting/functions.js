const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
};

const isMeetingInWorkHours = (
  workStart,
  workEnd,
  meetingStart,
  duration
) => {
  const start = timeToMinutes(meetingStart);
  const end = start + duration;

  return start >= timeToMinutes(workStart) &&
    end <= timeToMinutes(workEnd);
};
window.isMeetingInWorkHours = isMeetingInWorkHours;
