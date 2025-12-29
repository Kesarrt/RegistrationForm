import React, { useReducer } from 'react';
import './RegistrationForm.css'; // <--- IMPORT THE CSS HERE

// ... Keep your initialState, ACTIONS, and formReducer logic exactly the same ...
const initialState = {
  step: 1,
  formData: { name: '', email: '', username: '', password: '' },
  errors: {},
  isSubmitted: false,
};

const ACTIONS = {
  UPDATE_FIELD: 'UPDATE_FIELD',
  NEXT_STEP: 'NEXT_STEP',
  PREV_STEP: 'PREV_STEP',
  SUBMIT_FORM: 'SUBMIT_FORM',
  RESET_FORM: 'RESET_FORM',
};

function formReducer(state, action) {
  // ... (Keep the reducer logic exactly as before) ...
  switch (action.type) {
    case ACTIONS.UPDATE_FIELD:
      return { ...state, formData: { ...state.formData, [action.payload.field]: action.payload.value }, errors: { ...state.errors, [action.payload.field]: '' } };
    case ACTIONS.NEXT_STEP:
      if (state.step === 1) {
        const errors = {};
        if (!state.formData.name) errors.name = 'Name is required';
        if (!state.formData.email) errors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(state.formData.email)) errors.email = 'Email is invalid';
        if (Object.keys(errors).length > 0) return { ...state, errors };
      }
      if (state.step === 2) {
        const errors = {};
        if (!state.formData.username) errors.username = 'Username is required';
        if (!state.formData.password) errors.password = 'Password is required';
        if (Object.keys(errors).length > 0) return { ...state, errors };
      }
      return { ...state, step: state.step + 1, errors: {} };
    case ACTIONS.PREV_STEP:
      return { ...state, step: state.step - 1, errors: {} };
    case ACTIONS.SUBMIT_FORM:
      return { ...state, isSubmitted: true };
    case ACTIONS.RESET_FORM:
      return initialState;
    default:
      return state;
  }
}

const RegistrationForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: ACTIONS.UPDATE_FIELD,
      payload: { field: e.target.name, value: e.target.value },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: ACTIONS.SUBMIT_FORM });
  };

  if (state.isSubmitted) {
    return (
      <div className="form-container">
        <h2>Registration Successful!</h2>
        <p>Welcome, {state.formData.name}.</p>
        <button onClick={() => dispatch({ type: ACTIONS.RESET_FORM })} className="btn-primary">
          Reset Form
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      {/* Progress Indicator */}
      <div className="progress-bar">
        <div className={`step ${state.step >= 1 ? 'active' : ''}`}>1. Personal</div>
        <div className={`step ${state.step >= 2 ? 'active' : ''}`}>2. Account</div>
        <div className={`step ${state.step >= 3 ? 'active' : ''}`}>3. Review</div>
      </div>
      
      <form onSubmit={(e) => e.preventDefault()}>
        
        {/* Step 1 */}
        {state.step === 1 && (
          <div>
            <h3>Personal Details</h3>
            <div className="input-group">
              <label>Name</label>
              <input
                name="name"
                value={state.formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {state.errors.name && <span className="error-message">{state.errors.name}</span>}
            </div>
            <div className="input-group">
              <label>Email</label>
              <input
                name="email"
                value={state.formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {state.errors.email && <span className="error-message">{state.errors.email}</span>}
            </div>
          </div>
        )}

        {/* Step 2 */}
        {state.step === 2 && (
          <div>
            <h3>Account Details</h3>
            <div className="input-group">
              <label>Username</label>
              <input
                name="username"
                value={state.formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
              />
              {state.errors.username && <span className="error-message">{state.errors.username}</span>}
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={state.formData.password}
                onChange={handleChange}
                placeholder="Create a password"
              />
              {state.errors.password && <span className="error-message">{state.errors.password}</span>}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {state.step === 3 && (
          <div>
            <h3>Review & Submit</h3>
            <ul className="review-list">
              <li><strong>Name:</strong> {state.formData.name}</li>
              <li><strong>Email:</strong> {state.formData.email}</li>
              <li><strong>Username:</strong> {state.formData.username}</li>
              <li><strong>Password:</strong> ******</li>
            </ul>
          </div>
        )}

        {/* Buttons */}
        <div className="button-group">
          {state.step > 1 ? (
            <button type="button" onClick={() => dispatch({ type: ACTIONS.PREV_STEP })} className="btn-secondary">
              Back
            </button>
          ) : <div></div> /* Empty div to keep Next button on the right */}

          {state.step < 3 ? (
            <button type="button" onClick={() => dispatch({ type: ACTIONS.NEXT_STEP })} className="btn-primary">
              Next
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} className="btn-success">
              Submit
            </button>
          )}
        </div>

      </form>
    </div>
  );
};

export default RegistrationForm;