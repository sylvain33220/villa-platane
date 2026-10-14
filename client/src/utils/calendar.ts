export interface CalendarDay {
  date: Date;
  dateKey: string;
  isCurrentMonth: boolean;
}

export const formatCalendarDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getCalendarDays = (year: number, month: number): CalendarDay[] => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Lundi = premier jour de semaine
  const offset = (firstDay.getDay() + 6) % 7;

  const days: CalendarDay[] = [];

  const totalCells = Math.ceil((offset + lastDay.getDate()) / 7) * 7;

  for (let index = 0; index < totalCells; index++) {
    const date = new Date(year, month, index - offset + 1);

    days.push({
      date,
      dateKey: formatCalendarDate(date),
      isCurrentMonth: date.getMonth() === month && date.getFullYear() === year,
    });
  }

  return days;
};
