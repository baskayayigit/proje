import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { KimlikSaglayici } from './components/KimlikSaglayici';
import { RolKorumaliRota } from './components/RolKorumaliRota';
import { UygulamaDuzeni } from './components/UygulamaDuzeni';
import { LandingPage } from './pages/LandingPage';
import { GirisSayfasi } from './pages/GirisSayfasi';
import { KontrolPaneli } from './pages/KontrolPaneli';
import { DanisanYonetimi } from './pages/DanisanYonetimi';
import { ProgramYonetimi } from './pages/ProgramYonetimi';
import { SeansYonetimi } from './pages/SeansYonetimi';
import { AdminKullaniciYonetimi } from './pages/AdminKullaniciYonetimi';
import { HoroscopesPage } from './pages/HoroscopesPage';
import { AboutPage } from './pages/AboutPage';
import { LifeCoachingPage } from './pages/LifeCoachingPage';
import { ContactPage } from './pages/ContactPage';

function App() {
  return (
    <KimlikSaglayici>
      <UygulamaDuzeni>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<GirisSayfasi />} />
          <Route
            path="/dashboard"
            element={
              <RolKorumaliRota>
                <KontrolPaneli />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/clients"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT' ]}>
                <DanisanYonetimi />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/programs"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <ProgramYonetimi />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/about"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <AboutPage />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/sessions"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <SeansYonetimi />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/horoscopes"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <HoroscopesPage />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/life-coaching"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <LifeCoachingPage />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/contact"
            element={
              <RolKorumaliRota roles={[ 'ADMIN', 'COACH', 'ASSISTANT', 'CLIENT' ]}>
                <ContactPage />
              </RolKorumaliRota>
            }
          />
          <Route
            path="/admin/users"
            element={
              <RolKorumaliRota roles={[ 'ADMIN' ]}>
                <AdminKullaniciYonetimi />
              </RolKorumaliRota>
            }
          />
        </Routes>
      </UygulamaDuzeni>
    </KimlikSaglayici>
  );
}

export default App;

