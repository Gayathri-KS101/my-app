import { useEffect, useState } from "react";

const emojis = ["🦋", "🌸", "✨", "💕", "🧁"];

interface FloatingItem {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const FloatingElements = () => {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generated: FloatingItem[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 8,
      size: 16 + Math.random() * 14,
    }));
    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute opacity-40"
          style={{
            left: `${item.left}%`,
            top: `-30px`,
            fontSize: `${item.size}px`,
            animation: `petal-fall ${item.duration}s linear ${item.delay}s infinite`,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
};

export default FloatingElements;
