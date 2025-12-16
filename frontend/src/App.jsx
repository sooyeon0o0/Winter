// src/App.jsx

import { Route, Routes } from 'react-router';

import Layout from '@/components/layout';
import ViewData from '@/pages/ViewData';
import Home from '@/pages/Home';
import Trends from '@/pages/Trends';
import Growth from '@/pages/Growth';
import Marktet from '@/pages/Market';
import Production from '@/pages/Production';
import Upload from '@/pages/Upload';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='/trend' element={<Trends />} />
         <Route path='/market' element={<Marktet />} />
         <Route path='/upload' element={<Upload/>}/>
         <Route path='/growth' element={<Growth />} />
         <Route path='/production' element={<Production />} />
        <Route path='/viewData' element={<ViewData />} />
      </Route>
      <Route path='*' element={<h1>404 Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
