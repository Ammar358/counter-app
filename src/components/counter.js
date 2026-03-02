import PropTypes from "prop-types";

function Counter({ count, onIncrement, onDecrement, onReset }) {
  return (
    <div className="counter">
      <h2 className="counter-value">{count}</h2>

      <div className="button-group">
        <button className="btn decrement" onClick={onDecrement}>
          Decrement
        </button>

        <button className="btn increment" onClick={onIncrement}>
          Increment
        </button>

        <button className="btn reset" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

Counter.propTypes = {
  count: PropTypes.number.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Counter;