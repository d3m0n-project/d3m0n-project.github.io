import Header from './components/header';
import Footer from './components/footer';
import Mercury_icon from './assets/mercury_logo.png';
import ThreeScene from './components/three_scene';
import './index.css';

function App()
{
  return (
		<>
			<Header/>
			<section className='hero-container'>
				<ThreeScene/>
				{/*<img src={Mercury_icon} className='skull_visual'/>*/}
				<h1 className='mix-blend-difference content line text-justify'>Hack The World.</h1>
			</section>
      <Footer/>
    </>
  )
}

export default App;
