import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CounterApp from './Components/Day1/CounterApp'
import HideShowPassword from './Components/Day1/HideShowPassword'
import ToggleApp from './Components/Day1/ToggleApp'
import CharacterCounterApp from './Components/Day1/CharacterCounterApp'
import AgeCalculor from './Components/Day1/AgeCalculor'
import GratingApp from './Components/Day1/GratingApp'
import QuatesGenrateApp from './Components/Day1/QuatesGenrateApp'
import DisplayDateTime from './Components/Day1/DisplayDateTime'
import DIsgitalClock from './Components/Day1/DIsgitalClock'
import RegisterForm from './Components/Day1/RegisterForm'
import MultiStepForm from './Components/Day1/MultiStepForm'
import DynamicFormFields from './Components/Day1/DynamicFormFields'
import PasswordStrength from './Components/Day1/PasswordStrength'
import EmailValidate from './Components/Day1/EmailValidate'
import PasswordMatch from './Components/Day1/PasswordMatch'


function App() {

  return (
    <>
      <section id="center">
        <h1>Day one</h1>
        <CounterApp />
        <h6>==========================================================</h6>
        <HideShowPassword />
        <h6>==========================================================</h6>
        <ToggleApp />
        <h6>==========================================================</h6>
        <CharacterCounterApp />
        <h6>===========================================================</h6>
        <AgeCalculor />
        <h6>============================================================</h6>
        <GratingApp />
        <h6>============================================================</h6>
        <QuatesGenrateApp />
        <h6>============================================================</h6>
        <DisplayDateTime />
        <h6>============================================================</h6>
        <DIsgitalClock />
        <h6>============================================================</h6>
        <RegisterForm />
        <h6>============================================================</h6>
        <MultiStepForm />
        <h6>============================================================</h6>
        <DynamicFormFields />
        <h6>============================================================</h6>
        <PasswordStrength />
        <h6>============================================================</h6>
        <EmailValidate />
        <h6>============================================================</h6>
        <PasswordMatch />
        <h6>============================================================</h6>
    
      </section>


    </>
  )
}

export default App
