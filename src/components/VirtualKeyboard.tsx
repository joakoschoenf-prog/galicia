import { useState } from "react";
import { Keyboard } from "lucide-react";

interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const VirtualKeyboard = ({ onKeyPress, isOpen, onToggle }: VirtualKeyboardProps) => {
  const [shuffledNumbers, setShuffledNumbers] = useState(() => shuffleArray());

  function shuffleArray() {
    const nums = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    return nums;
  }

  const handleKeyPress = (key: string) => {
    onKeyPress(key);
  };

  const handleShuffle = () => {
    setShuffledNumbers(shuffleArray());
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <Keyboard className="w-5 h-5" />
        <span>Teclado Virtual</span>
      </button>
    );
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3"
      >
        <Keyboard className="w-5 h-5" />
        <span>Teclado Virtual</span>
      </button>
      <div className="grid grid-cols-5 gap-1 max-w-[250px]">
        {shuffledNumbers.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleKeyPress(num)}
            className="w-12 h-10 border border-border rounded text-sm font-medium hover:bg-secondary transition-colors"
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onKeyPress("backspace")}
          className="w-12 h-10 border border-border rounded text-xs font-medium hover:bg-secondary transition-colors"
        >
          ←
        </button>
        <button
          type="button"
          onClick={handleShuffle}
          className="w-12 h-10 border border-border rounded text-xs font-medium hover:bg-secondary transition-colors"
        >
          ↻
        </button>
      </div>
    </div>
  );
};

export default VirtualKeyboard;
