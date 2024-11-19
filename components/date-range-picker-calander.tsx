import { DateRangePicker } from 'react-date-range';
import { addDays } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

interface DateRangeSelectorProps {
  startDate: Date | undefined;
  endDate: Date | undefined;
  onDateChange: (newStartDate: Date, newEndDate: Date) => void;
}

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
          startDate: startDate || new Date(),
          endDate: endDate || addDays(new Date(), 7),
          key: 'selection'
        }
      ]}
      rangeColors={['#B87288']}
      direction="horizontal"
      locale={enUS}
    />
  );
};

export default DateRangeSelector;
