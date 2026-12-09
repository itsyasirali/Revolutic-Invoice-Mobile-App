import { useState } from 'react';

/** Open/closed state of a header search field; closing clears the text */
const useHeaderSearch = (value: string, onChange: (text: string) => void) => {
  const [isOpen, setIsOpen] = useState(false);
  const isVisible = isOpen || value.length > 0;

  const handleOpen = () => setIsOpen(true);

  const handleClose = () => {
    onChange('');
    setIsOpen(false);
  };

  return { isVisible, handleOpen, handleClose };
};

export default useHeaderSearch;
