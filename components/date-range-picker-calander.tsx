import { DateRangePicker } from 'react-date-range';
import { addDays, addMonths, addYears } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

interface DateRangeSelectorProps {
  startDate: Date | any;
  endDate: Date | any;
  onDateChange: (newStartDate: Date, newEndDate: Date) => void;
}

const today = new Date();
const tomorrow = addDays(today, 1);
const nextWeekStart = addDays(today, 7);
const nextMonth = addMonths(today, 1);
const nextYear = addYears(today, 1);

const futureRanges = [
  {
    label: 'Today',
    range: () => ({
      startDate: today,
      endDate: today,
    }),
    key: 'today',
    isSelected: (dateRange: any) => {
      const rangeStartDate = new Date(dateRange.startDate);
      const rangeEndDate = new Date(dateRange.endDate);
      return (
        rangeStartDate.getTime() === today.getTime() &&
        rangeEndDate.getTime() === today.getTime()
      );
    },
  },
  {
    label: 'Tomorrow',
    range: () => ({
      startDate: tomorrow,
      endDate: tomorrow,
    }),
    key: 'tomorrow',
    isSelected: (dateRange: any) => {
      const rangeStartDate = new Date(dateRange.startDate);
      const rangeEndDate = new Date(dateRange.endDate);
      return (
        rangeStartDate.getTime() === tomorrow.getTime() &&
        rangeEndDate.getTime() === tomorrow.getTime()
      );
    },
  },
  {
    label: 'Next Week',
    range: () => ({
      startDate: nextWeekStart,
      endDate: addDays(nextWeekStart, 7),
    }),
    key: 'nextWeek',
    isSelected: (dateRange: any) => {
      const rangeStartDate = new Date(dateRange.startDate);
      const rangeEndDate = new Date(dateRange.endDate);
      return (
        rangeStartDate.getTime() === nextWeekStart.getTime() &&
        rangeEndDate.getTime() === addDays(nextWeekStart, 7).getTime()
      );
    },
  },
  {
    label: 'Next Month',
    range: () => ({
      startDate: nextMonth,
      endDate: addMonths(nextMonth, 1),
    }),
    key: 'nextMonth',
    isSelected: (dateRange: any) => {
      const rangeStartDate = new Date(dateRange.startDate);
      const rangeEndDate = new Date(dateRange.endDate);
      return (
        rangeStartDate.getTime() === nextMonth.getTime() &&
        rangeEndDate.getTime() === addMonths(nextMonth, 1).getTime()
      );
    },
  },
  {
    label: 'Next Year',
    range: () => ({
      startDate: nextYear,
      endDate: addYears(nextYear, 1),
    }),
    key: 'nextYear',
    isSelected: (dateRange: any) => {
      const rangeStartDate = new Date(dateRange.startDate);
      const rangeEndDate = new Date(dateRange.endDate);
      return (
        rangeStartDate.getTime() === nextYear.getTime() &&
        rangeEndDate.getTime() === addYears(nextYear, 1).getTime()
      );
    },
  }
];

const DateRangeSelector = ({
  startDate,
  endDate,
  onDateChange
}: DateRangeSelectorProps) => {
  return (
    <DateRangePicker
      className="w-full overflow-hidden rounded-xl !text-black"
      onChange={(item) => {
        const newStartDate = item.selection.startDate || new Date();
        const newEndDate = item.selection.endDate || addDays(new Date(), 7);
        onDateChange(newStartDate, newEndDate);
      }}
      showDateDisplay={false}
      moveRangeOnFirstSelection={false}
      months={2}
      ranges={[
        {
          startDate: startDate || endDate || new Date(),
          endDate: endDate || startDate || new Date(),
          key: 'selection'
        }
      ]}
      rangeColors={['#B87288']}
      direction="horizontal"
      locale={enUS}
      staticRanges={futureRanges}
      minDate={today}
    />
  );
};

export default DateRangeSelector;
