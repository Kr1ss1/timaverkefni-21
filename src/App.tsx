import confetti from "canvas-confetti";
import { Toaster, toast } from "sonner";
import Door from "./components/Door";
import { surprises } from "./data/surprises";
import { useLocalStorage } from "./hooks/useLocalStorage";

const TEST_MODE = false;

function isUnlocked(day: number): boolean {
  if (TEST_MODE) return true;
  const today = new Date();
  return today.getMonth() === 11 && today.getDate() >= day;
}

export default function App() {
  const [opened, setOpened] = useLocalStorage<number[]>("opened-doors", []);

  function openDoor(day: number) {
    if (opened.includes(day)) return;

    if (!isUnlocked(day)) {
      toast.error(`Þolinmæði! ${day}. desember er ekki kominn.`);
      return;
    }

    setOpened([...opened, day]);
    toast(`${day}. desember: ${surprises[day - 1]}`);

    if (day === 24) {
      confetti({ particleCount: 200, spread: 90 });
    }
  }

  return (
    <div className="app">
      <h1>Jóladagatal</h1>
      <p className="count">
        {opened.length} af {surprises.length} hólfum opnuð
      </p>

      <div className="grid">
        {surprises.map((surprise, index) => {
          const day = index + 1;
          return (
            <Door
              key={day}
              day={day}
              surprise={surprise}
              isOpen={opened.includes(day)}
              isLocked={!isUnlocked(day)}
              onOpen={openDoor}
            />
          );
        })}
      </div>

      <Toaster richColors position="bottom-center" />
    </div>
  );
}
