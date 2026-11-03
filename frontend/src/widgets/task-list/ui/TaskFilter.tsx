import { TaskFilters, type FilterValue } from '@entities/task';

interface TaskFilterProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const TaskFilter = ({ value, onChange }: TaskFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {TaskFilters.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-1 text-sm font-medium transition-colors cursor-pointer ${
              isActive ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
