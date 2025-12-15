import React, {useEffect} from 'react';
// import {useSelector} from 'react-redux';
import './App.css';

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {getUser} from './actions/userActions';

import Header from './components/layouts/header';
import Footer from './components/layouts/footer';
import Dashboard from './components/authorized/dashboard';

import Index from './components/index';

import AnimalsDT from './components/authorized/animalsDT';
import UpdateAnimal from './components/authorized/animalUpdate';
import NewAnimal from './components/authorized/animalCreate';
import ViewAnimal from './components/authorized/animalRead';
import AnimalProfile from './components/animal/animalProfile';

import Checkup from './components/authorized/checkupCreate';
import CheckupList from './components/authorized/checkupDT';
import UpdateCheckup from './components/authorized/checkupUpdate';

import Adopt from './components/adoption/adopt';
import AdoptionList from './components/authorized/adoptionDT';

import AdoptersDT from './components/authorized/adoptersDT';
import UpdateAdopter from './components/authorized/adopterUpdate';
import NewAdopter from './components/authorized/adopterCreate';
import ViewAdopter from './components/authorized/adopterRead';

import PersonnelsDT from './components/authorized/personnelsDT';
import UpdatePersonnel from './components/authorized/personnelUpdate';
import NewPersonnel from './components/authorized/personnelCreate';
import ViewPersonnel from './components/authorized/personnelRead';

import DiseasesInjuriesDT from './components/authorized/diseasesInjuriesDT';
import UpdateDiseaseInjury from './components/authorized/diseaseInjuryUpdate';
import NewDiseaseInjury from './components/authorized/diseaseInjuryCreate';
import ViewDiseaseInjury from './components/authorized/diseaseInjuryRead';

import AdopterProfile from './components/adoption/adopterProfile';
import AdopterRegister from './components/user/adopterRegister';
import PersonnelRegister from './components/user/personnelRegister';

// import PersonnelGoogleRegister from './components/user/personnel-google-register'

import Login from './components/user/login';

import ProtectedRoute from './components/route/ProtectedRoute'

import store from './store'

function App() {

  useEffect(()=>{
    store.dispatch(getUser());
  }, [])

  // const{user, isAuthenticated, loading} = useSelector(state=>state.user);

  return (
    <Router>
      <div className="App d-flex flex-column">
        <Header/>
        <Routes>

          <Route path="/" element={<Index/>} exact="true"/>
          <Route path="/search/:keyword" element={<Index/>} exact="true"/>

          <Route path="/dashboard" element={<ProtectedRoute isAuth={true}><Dashboard/></ProtectedRoute>} exact="true"/>
          <Route path="/adopter/profile" element={<ProtectedRoute isAdopter={true}><AdopterProfile/></ProtectedRoute>} exact="true"/>

          <Route path="/login" element={<Login/>} exact="true"/>
          <Route path="/register" element={<AdopterRegister/>} exact="true"/>
          <Route path="/personnel/register" element={<PersonnelRegister/>} exact="true"/>

          {/*<Route path="/personnel/register-with-Google" element={<PersonnelGoogleRegister/>} exact="true"/>*/}


          <Route path="/animal/:id" element={<AnimalProfile/>} exact="true"/>
          <Route path="/adopt/:id" element={<ProtectedRoute isAdopter={true}><Adopt/></ProtectedRoute>} exact="true"/>


          {/*ADMIN*/}

          {/*ANIMALS*/}
          <Route path="/authorized/animals" element={<ProtectedRoute isAuth={true}><AnimalsDT/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/animal/new" element={<ProtectedRoute isAuth={true}><NewAnimal/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/animal/:id/edit" element={<ProtectedRoute isAuth={true}><UpdateAnimal/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/animal/:id" element={<ProtectedRoute isAuth={true}><ViewAnimal/></ProtectedRoute>} exact="true"/>

          <Route path="/authorized/checkup-list" element={<ProtectedRoute isAuth={true}><CheckupList/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/checkup/:id" element={<ProtectedRoute isVet={true}><Checkup/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/checkup/:id/update" element={<ProtectedRoute isVet={true}><UpdateCheckup/></ProtectedRoute>} exact="true"/>

          {/*ADOPTERS*/}
          <Route path="/authorized/adopters" element={<ProtectedRoute isAuth={true}><AdoptersDT/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/adopter/new" element={<ProtectedRoute isAuth={true}><NewAdopter/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/adopter/:id/edit" element={<ProtectedRoute isAuth={true}><UpdateAdopter/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/adopter/:id" element={<ProtectedRoute isAuth={true}><ViewAdopter/></ProtectedRoute>} exact="true"/>

          <Route path="/authorized/adoption-list" element={<ProtectedRoute isAuth={true}><AdoptionList/></ProtectedRoute>} exact="true"/>

          {/*PERSONNELS*/}
          <Route path="/authorized/personnels" element={<ProtectedRoute isAuth={true}><PersonnelsDT/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/personnel/new" element={<ProtectedRoute isAuth={true}><NewPersonnel/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/personnel/:id/edit" element={<ProtectedRoute isAuth={true}><UpdatePersonnel/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/personnel/:id" element={<ProtectedRoute isAuth={true}><ViewPersonnel/></ProtectedRoute>} exact="true"/>

          {/*DISEASES AND INJURIES*/}
          <Route path="/authorized/diseases-injuries" element={<ProtectedRoute isAuth={true}><DiseasesInjuriesDT/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/disease-injury/new" element={<ProtectedRoute isAuth={true}><NewDiseaseInjury/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/disease-injury/:id/edit" element={<ProtectedRoute isAuth={true}><UpdateDiseaseInjury/></ProtectedRoute>} exact="true"/>
          <Route path="/authorized/disease-injury/:id" element={<ProtectedRoute isAuth={true}><ViewDiseaseInjury/></ProtectedRoute>} exact="true"/>


        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
