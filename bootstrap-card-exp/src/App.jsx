import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import deer from "./assets/deer-9782268.jpg";
import christmas from "./assets/merry-christmas-5860209.jpg";
import snowball from "./assets/snowball-9772098.jpg";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Bootstrap Card Layout</h1>

      <div className="row">
       
        <div className="col-md-4 mb-4">
          <div className="card">
            <img src={deer} className="card-img-top" alt="Deer" />
            <div className="card-body">
              <h5 className="card-title">Deer</h5>
              <p className="card-text">Beautiful deer in nature.</p>
              <button className="btn btn-primary">Click 1</button>
            </div>
          </div>
        </div>

      
        <div className="col-md-4 mb-4">
          <div className="card">
            <img src={christmas} className="card-img-top" alt="Christmas" />
            <div className="card-body">
              <h5 className="card-title">Christmas</h5>
              <p className="card-text">Merry Christmas celebration.</p>
              <button className="btn btn-secondary">Click 2</button>
            </div>
          </div>
        </div>

       
        <div className="col-md-4 mb-4">
          <div className="card">
            <img src={snowball} className="card-img-top" alt="Snowball" />
            <div className="card-body">
              <h5 className="card-title">Snowball</h5>
              <p className="card-text">Winter snowball scene.</p>
              <button className="btn btn-success">Click 3</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
