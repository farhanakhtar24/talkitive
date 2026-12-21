"use client";
import { format, isThisWeek, isThisYear, isToday, isYesterday } from "date-fns";
import React from "react";
import useMounted from "../hooks/useMounted";

export const formatDay = (date: Date) => {
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  if (isThisWeek(date)) return format(date, "EEEE");
  return format(date, isThisYear(date) ? "d MMM" : "d MMM yyyy");
};

type Props = { date: Date | string; relative?: boolean };

// The server doesn't know the visitor's time zone, so this fills in after load.
// relative: the time for today, otherwise the day.
const LocalTime = ({ date, relative }: Props) => {
  const mounted = useMounted();
  const value = new Date(date);

  return (
    <time dateTime={value.toISOString()}>
      {mounted &&
        (relative && !isToday(value) ? formatDay(value) : format(value, "p"))}
    </time>
  );
};

export default LocalTime;
