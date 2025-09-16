import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./index.css";
import At from './At';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    {1>0  ?<App/>:<At/>}
  </>
);
