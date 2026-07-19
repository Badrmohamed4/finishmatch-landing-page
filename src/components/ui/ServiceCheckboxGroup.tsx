import { SERVICE_OPTIONS, type ServiceOption } from "@/types";

interface ServiceCheckboxGroupProps {
  selected: ServiceOption[];
  onToggle: (service: ServiceOption) => void;
}

export default function ServiceCheckboxGroup({ selected, onToggle }: ServiceCheckboxGroupProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {SERVICE_OPTIONS.map((service) => {
        const isChecked = selected.includes(service);
        return (
          <label
            key={service}
            className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm transition-colors duration-150 ${
              isChecked
                ? "border-primary bg-primary/[0.06] text-primary font-medium"
                : "border-black/10 bg-white text-ink hover:border-black/20"
            }`}
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => onToggle(service)}
              className="h-4 w-4 shrink-0 rounded accent-primary"
            />
            {service}
          </label>
        );
      })}
    </div>
  );
}
