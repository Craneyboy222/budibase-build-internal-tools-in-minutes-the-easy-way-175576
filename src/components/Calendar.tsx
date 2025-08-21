import React from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';

import 'react-big-calendar/lib/css/react-big-calendar.css';

interface CalendarProps {
  events: any[];
}

const localizer = momentLocalizer(moment);

const Calendar: React.FC<CalendarProps> = ({ events }) => {
  return <BigCalendar localizer={localizer} events={events} startAccessor="start" endAccessor="end" style={{ height: 500 }} aria-label="Calendar" />;
};

export default Calendar;
