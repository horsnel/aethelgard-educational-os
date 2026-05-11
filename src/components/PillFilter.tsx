interface PillFilterProps {
  options: string[]
  active: string
  onChange: (val: string) => void
}

export default function PillFilter({ options, active, onChange }: PillFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {options.map(opt => {
        const isActive = active === opt
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`
              px-[18px] py-2 rounded-full text-[12px] font-medium uppercase tracking-[0.06em]
              transition-all duration-150
              ${isActive
                ? 'bg-sovereign-brown text-white'
                : 'bg-white border border-sovereign-stone text-sovereign-slate hover:border-sovereign-brown'
              }
            `}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}
