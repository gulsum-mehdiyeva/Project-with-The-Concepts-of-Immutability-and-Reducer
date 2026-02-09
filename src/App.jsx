import React from 'react';
import { useReducer } from 'react';
import TotalDisplay from './components/TotalDisplay.jsx';
import CalcButton from './components/CalcButton.jsx';
import {
  typeToCurrent,
  changeOperation,
  clearDisplay,
  memoryIncr,
  memoryRecall,
  memoryClear,
  equals,
} from './store/actions.jsx';
import reducer, { initialState, calculateResult } from './store/reducers.jsx';

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleNumber(e) {
    dispatch(typeToCurrent(e.target.value));
  }

  function handleOperation(e) {
    dispatch(changeOperation(e.target.value));
  }

  function handleDisplay() {
    dispatch(clearDisplay());
  }

  function handleEqual() {
    dispatch(equals());
  }

  function handleMemoryIncr() {
    dispatch(memoryIncr());
  }

  function handleMemoryRecall() {
    dispatch(memoryRecall());
  }

  function handleMemoryClear() {
    dispatch(memoryClear());
  }

  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-dark">
        <span className="navbar-brand"> Reducer Challenge</span>
      </nav>

      <div className="container row mt-5">
        <div className="col-md-12 d-flex justify-content-center">
          <form name="Cal">
            <TotalDisplay value={state.total} />
            <div className="row details">
              <span id="operation">
                <b>Operation:</b> {state.operation}
              </span>
              <span id="memory">
                <b>Memory:</b> {state.memory}
              </span>
            </div>
            <div className="row">
              <CalcButton value={'M+'} onClick={handleMemoryIncr} />
              <CalcButton value={'MR'} onClick={handleMemoryRecall} />
              <CalcButton value={'MC'} onClick={handleMemoryClear} />
            </div>
            <div className="row">
              <CalcButton value={1} onClick={handleNumber} />
              <CalcButton value={2} onClick={handleNumber} />
              <CalcButton value={3} onClick={handleNumber} />
            </div>

            <div className="row">
              <CalcButton value={4} onClick={handleNumber} />
              <CalcButton value={5} onClick={handleNumber} />
              <CalcButton value={6} onClick={handleNumber} />
            </div>

            <div className="row">
              <CalcButton value={7} onClick={handleNumber} />
              <CalcButton value={8} onClick={handleNumber} />
              <CalcButton value={9} onClick={handleNumber} />
            </div>
            <div className="row">
              <CalcButton value={'+'} onClick={handleOperation} />
              <CalcButton value={0} onClick={handleNumber} />
              <CalcButton value={'-'} onClick={handleOperation} />
            </div>
            <div className="row">
              <CalcButton value={'*'} onClick={handleOperation} />
              <CalcButton value={'/'} onClick={handleOperation} />
              <CalcButton value={'CE'} onClick={handleDisplay} />
            </div>

            <div className="row eq_button">
              <CalcButton value={'='} onClick={handleEqual} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
