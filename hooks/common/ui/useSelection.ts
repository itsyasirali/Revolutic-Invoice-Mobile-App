import { useState } from 'react';

/** Picking several records of a list. */
const useSelection = () => {
  const [selecting, setSelecting] = useState(false);
  const [ids, setIds] = useState<number[]>([]);

  return {
    selecting,
    ids,
    start: () => setSelecting(true),
    stop: () => {
      setSelecting(false);
      setIds([]);
    },
    toggle: (id: number | string) =>
      setIds((list) => (list.includes(Number(id)) ? list.filter((x) => x !== Number(id)) : [...list, Number(id)])),
    has: (id: number | string) => ids.includes(Number(id)),
  };
};

export default useSelection;
