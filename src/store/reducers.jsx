import {
  APPLY_NUMBER,
  CHANGE_OPERATION,
  CLEAR_DISPLAY,
  EQUALS,
  MEMORY_INCR,
  MEMORY_RECALL,
  MEMORY_CLEAR,
  TYPE_TO_CURRENT,
} from './actions.jsx';

export const initialState = {
  total: 0,
  operation: '+',
  memory: 0,
  currentNumber: 0,
};

export const calculateResult = (num1, num2, operation) => {
  switch (operation) {
    case '+':
      return num1 + num2;
    case '*':
      return num1 * num2;
    case '-':
      return num1 - num2;
    case '/':
      return num1 / num2;
    default:
      return;
  }
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case APPLY_NUMBER:
      return {
        ...state,
        total: calculateResult(state.total, action.payload, state.operation),
      };

    case CHANGE_OPERATION:
      return {
        ...state,
        total: 0,
        operation: action.payload,
        currentNumber: state.total,
      };

    case CLEAR_DISPLAY:
      return {
        ...state,
        total: initialState.total,
      };

    case EQUALS:
      return {
        ...state,
        total: calculateResult(
          state.currentNumber,
          state.total,
          state.operation
        ),
      };

    case MEMORY_INCR:
      return {
        ...state,
        memory: state.total,
      };

    case MEMORY_RECALL:
      return {
        ...state,
        total: state.memory,
      };

    case MEMORY_CLEAR:
      return {
        ...state,
        memory: 0,
      };

    case TYPE_TO_CURRENT:
      return {
        ...state,
        total:
          state.total == 0
            ? action.payload
            : state.total.toString() + action.payload.toString(),
      };

    default:
      return state;
  }
};

export default reducer;
