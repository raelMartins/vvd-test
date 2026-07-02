import { useLibrary } from './hooks/useLibrary'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'

function App() {
  const {
    library,
    canvasItems,
    handleAddImage,
    handlePlaceOnCanvas,
    handleRemoveFromCanvas,
    handleUpdateCanvasPosition,
    handleClearCanvas,
  } = useLibrary()

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <Sidebar
        library={library}
        onAddImage={handleAddImage}
        onPlaceOnCanvas={handlePlaceOnCanvas}
      />
      <div className="ml-[350px] flex min-h-screen flex-1">
        <Canvas
          items={canvasItems}
          onRemoveFromCanvas={handleRemoveFromCanvas}
          onUpdateCanvasPosition={handleUpdateCanvasPosition}
          onClearCanvas={handleClearCanvas}
        />
      </div>
    </div>
  )
}

export default App
