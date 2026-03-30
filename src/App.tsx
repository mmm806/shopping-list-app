import AddItemForm from './components/AddItemForm'
import ShoppingItem from './components/ShoppingItem'
import { useShoppingStore } from './store/shoppingStore'

export default function App() {
  const { items, removeItem, toggleItem, clearChecked } = useShoppingStore()
  const remaining = items.filter((i) => !i.checked).length
  const hasChecked = items.some((i) => i.checked)

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">🛒 쇼핑 리스트</h1>
          {items.length > 0 && (
            <span className="text-sm text-gray-500">
              {remaining > 0 ? `${remaining}개 남음` : '모두 완료!'}
            </span>
          )}
        </header>

        <AddItemForm />

        {items.length === 0 ? (
          <p className="text-center text-gray-400 mt-16 text-sm">
            아이템을 추가해 보세요.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                onToggle={toggleItem}
                onRemove={removeItem}
              />
            ))}
          </ul>
        )}

        {hasChecked && (
          <button
            onClick={clearChecked}
            className="mt-5 w-full py-2 text-sm text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          >
            완료된 항목 삭제
          </button>
        )}
      </div>
    </div>
  )
}
