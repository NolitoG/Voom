"use client";

import { timeSlotButtonClass } from "@/components/ui/time-slot-styles";

type TimeWheelColumnProps = {
  values: readonly string[];
  selected: string;
  onSelect: (value: string) => void;
};

export function TimeWheelColumn({ values, selected, onSelect }: TimeWheelColumnProps) {
  return (
    <div className="min-w-[120px] flex-1 rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-800">
      <div className="flex flex-col">
        {values.map((v) => (
          <button key={v} type="button" onClick={() => onSelect(v)} className={timeSlotButtonClass(selected === v)}>
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
