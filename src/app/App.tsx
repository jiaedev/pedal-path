import { Route, Routes } from 'react-router';
import GlobalLayout from './GlobalLayout';
import './styles/fonts.css';
import Home from '../pages/Home';
import RideView from '../pages/RideView';

function App() {
  return (
    <Routes>
      <Route element={<GlobalLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/ride/:rideId' element={<RideView />} />
      </Route>
    </Routes>
  );
}

export default App;
