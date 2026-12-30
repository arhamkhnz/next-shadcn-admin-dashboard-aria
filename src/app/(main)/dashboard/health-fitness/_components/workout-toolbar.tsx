"use client";

import { useState } from "react";

import { getLocalTimeZone, parseDate } from "@internationalized/date";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverTrigger } from "@/components/ui/popover";

export function WorkoutToolbar({ today }: { today: string }) {
  const [date, setDate] = useState(() => parseDate(today));
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <PopoverTrigger isOpen={open} onOpenChange={setOpen}>
        <Button variant="outline">
          <CalendarIcon data-icon="inline-start" />
          {format(date.toDate(getLocalTimeZone()), "PPP")}
        </Button>
        <Popover aria-label="Workout date" className="w-auto p-0">
          <Calendar
            aria-label="Workout date"
            value={date}
            onChange={(day) => {
              setDate(day);
              setOpen(false);
            }}
          />
        </Popover>
      </PopoverTrigger>
      <Button type="button">
        <Plus data-icon="inline-start" />
        Log workout
      </Button>
    </div>
  );
}
