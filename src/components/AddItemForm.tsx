import { useState, type FormEvent } from 'react'
import { useShoppingStore } from '../store/shoppingStore'

export default function AddItemForm() {
  const [value, setValue] = useState('')
  const addItem = useShoppingStore((s) => s.addItem)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    addItem(value)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="아이템 입력..."
        aria-label="새 아이템 이름"
        className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-800 placeholder:text-gray-400"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="px-5 py-2.5 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        추가
      </button>
    </form>
  )
}
