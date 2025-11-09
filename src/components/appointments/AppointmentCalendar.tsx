import React, { useState } from 'react';
import { Appointment } from '../../utils/storage';
import { getMonthDays, getMonthName, formatDateShort } from '../../utils/dateUtils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onDateClick: (date: string) => void;
  selectedDate?: string;
}

export const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({
  appointments,
  onDateClick,
  selectedDate,
}) => {
  const now = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1));

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const days = getMonthDays(year, month);

  const getAppointmentCount = (dayNum: number): number => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
    return appointments.filter(a => a.date === dateStr).length;
  };

  const getDayString = (dayNum: number): string => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
  };

  const isToday = (dayNum: number | null): boolean => {
    if (!dayNum) return false;
    const dateStr = getDayString(dayNum);
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    return dateStr === todayStr;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {getMonthName(month)} {year}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {dayNames.map(name => (
          <div key={name} className="text-center text-sm font-medium text-gray-600 py-2">
            {name}
          </div>
        ))}

        {days.map((dayNum, idx) => {
          const isTodayCheck = isToday(dayNum);
          const dateStr = dayNum ? getDayString(dayNum) : '';
          const count = dayNum ? getAppointmentCount(dayNum) : 0;
          const isSelected = dateStr === selectedDate;

          return (
            <div key={idx}>
              {dayNum ? (
                <button
                  onClick={() => onDateClick(dateStr)}
                  className={`w-full aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition ${
                    isTodayCheck
                      ? 'border-2 border-teal-600 bg-teal-50'
                      : isSelected
                      ? 'bg-teal-100 border border-teal-300'
                      : count > 0
                      ? 'bg-teal-50 border border-teal-200 hover:bg-teal-100'
                      : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  <span className="text-gray-900">{dayNum}</span>
                  {count > 0 && (
                    <span className="text-xs mt-1 px-1.5 py-0.5 bg-teal-600 text-white rounded">
                      {count}
                    </span>
                  )}
                </button>
              ) : (
                <div className="w-full aspect-square rounded-lg bg-gray-50 border border-gray-100" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
