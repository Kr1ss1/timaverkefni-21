import { Gift, Lock } from "lucide-react";
import { motion } from "motion/react";

type DoorProps = {
  day: number;
  surprise: string;
  isOpen: boolean;
  isLocked: boolean;
  onOpen: (day: number) => void;
};

export default function Door({
  day,
  surprise,
  isOpen,
  isLocked,
  onOpen,
}: DoorProps) {
  return (
    <div className="cell">
      <div className="inside">
        <p className="day-small">{day}. des</p>
        <p>{surprise}</p>
      </div>

      <motion.button
        className="door"
        style={{ transformOrigin: "left" }}
        animate={{ rotateY: isOpen ? -110 : 0 }}
        transition={{ duration: 0.6 }}
        whileHover={isOpen ? undefined : { scale: 1.05 }}
        whileTap={isOpen ? undefined : { scale: 0.95 }}
        onClick={() => onOpen(day)}
        disabled={isOpen}
        aria-label={`${day}. desember${isLocked ? " (læst)" : ""}`}
      >
        <span className="day">{day}</span>
        {isLocked ? <Lock size={28} /> : <Gift size={28} />}
      </motion.button>
    </div>
  );
}
