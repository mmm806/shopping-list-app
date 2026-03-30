import type { ShoppingItem as ShoppingItemType } from '../types'

interface Props {
  item: ShoppingItemType
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export default function ShoppingItem({ item, onToggle, onRemove }: Props) {
  return (
    <li className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-100">
      <label className="flex items-center gap-3 flex-1 cursor-pointer min-w-0">
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => onToggle(item.id)}
          aria-label={`${item.name} 완료 여부`}
          className="w-5 h-5 accent-green-500 cursor-pointer flex-shrink-0"
        />
        <span
          className={`truncate transition-colors duration-150 ${
            item.checked ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
        >
          {item.name}
        </span>
      </label>
      <button
        onClick={() => onRemove(item.id)}
        aria-label={`${item.name} 삭제`}
        className="flex-shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
        </svg>
      </button>
    </li>
  )
}
