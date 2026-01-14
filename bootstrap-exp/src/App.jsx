import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center">Learning Bootstrap</h2>

      <div className="card p-3 mt-3">
        <div className="form-center">
          <input
            className="form-control mb-3"
            placeholder="Enter your name"
          />
          <button className="btn btn-primary">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
