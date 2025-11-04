import { useState } from "react";

interface DateRangeSelectorProps {
  onChange: (range: string) => void;
}

const DateRangeSelector = ({ onChange }: DateRangeSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");

  const ranges = ["Today", "This Week", "This Month", "Last 30 Days", "Custom"];

  const handleSelect = (range: string) => {
    setSelectedRange(range);
    onChange(range);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center w-full rounded-md border border-border shadow-sm px-4 py-2 bg-card text-sm font-medium text-foreground hover:bg-accent focus:outline-none"
      >
        {selectedRange}
        <svg
          className="-mr-1 ml-2 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-card ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {ranges.map((range) => (
              <a
                key={range}
                href="#"
                onClick={() => handleSelect(range)}
                className="block px-4 py-2 text-sm text-foreground hover:bg-accent"
              >
                {range}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangeSelector;
