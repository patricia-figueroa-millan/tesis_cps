import React from 'react';
import ReactDOM from 'react-dom';
import { Router, Route, hashHistory, IndexRedirect } from 'react-router';
import Page from './components/Page';
import App from './App';
import Dashboard from './components/dashboard/Dashboard';
import ControlNodos from './components/ControlNodos/Nodos'; 
import Historico from './components/Historico/Reportes';
import Login from './components/Login/Login'; 

const routes =
    <Route path={'/'} component={Page}>
        <IndexRedirect to="/login" />  {/* Redirige a /login */}
        <Route path={'login'} component={Login} />  {/* Ruta de Login */}
        <Route path={'app'} component={App}>
            
            <Route path={'dashboard/index'} component={Dashboard} />
            <Route path={'dashboard/control-nodos'} component={ControlNodos} /> 
            <Route path={'dashboard/historico'} component={Historico} /> 
        </Route>
    </Route>;

ReactDOM.render(
  <Router history={hashHistory}>
      {routes}
  </Router>,
  document.getElementById('root')
);
