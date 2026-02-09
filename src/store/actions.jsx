export const APPLY_NUMBER = 'APPLY_NUMBER';
export const CHANGE_OPERATION = 'CHANGE_OPERATION';
export const CLEAR_DISPLAY = 'CLEAR_DISPLAY';
export const EQUALS = 'EQUALS';
export const MEMORY_INCR = 'MEMORY_INCR';
export const MEMORY_RECALL = 'MEMORY_RECALL';
export const MEMORY_CLEAR = 'MEMORY_CLEAR';
export const TYPE_TO_CURRENT = 'TYPE_TO_CURRENT';

export const applyNumber = (number) => {
  return { type: APPLY_NUMBER, payload: Number(number) };
};

export const changeOperation = (operation) => {
  return { type: CHANGE_OPERATION, payload: operation };
};
export const clearDisplay = () => {
  return { type: CLEAR_DISPLAY };
};

export const equals = () => {
  return { type: EQUALS };
};

export const memoryIncr = () => {
  return { type: MEMORY_INCR };
};
export const memoryRecall = () => {
  return { type: MEMORY_RECALL };
};
export const memoryClear = () => {
  return { type: MEMORY_CLEAR };
};

export const typeToCurrent = (number) => {
  return { type: TYPE_TO_CURRENT, payload: Number(number) };
};
