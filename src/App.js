import logo from './logo.svg';
import './App.css';
import Controlled from './components/Controlled';
import Uncontrolled from './components/Uncontrolled';
import FormikForm from './components/FormikWithYup';
import RegistrationForm from './components/UseForm';
import FormWithoutYup from './components/FormWithoutYup';
import FormWithYup from './components/FormWithYup';
import ImageSlider from './components/ImageSlider';
import { createBrowserRouter } from 'react-router-dom';
import UseFormWithYup from './components/UseFormWithYup/UseFormWithYup';
import UseFormWithZod from './components/UseFormWithZod/UseFormWithZod';


function App() {
  return (
    <div className="App">
      {/* <Controlled /> */}
      {/*<Uncontrolled /> */}
      {/* <FormikForm /> */}
      {/* <RegistrationForm /> */}
{/* 
      <FormWithoutYup /> */}
      {/* <FormWithYup /> */}
      {/* <ImageSlider /> */}
      <UseFormWithYup/>
      {/* <UseFormWithZod/> */}
    </div>
  );
}

export default App;
