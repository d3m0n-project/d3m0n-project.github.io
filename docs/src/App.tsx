import Header from './components/header';
import Footer from './components/footer';
// import Mercury_icon from './assets/mercury_logo.png';
import SkullScene from './components/scenes/skull_scene';
import D3m0nC1Scene from './components/scenes/d3m0n_c1_scene';
import './index.css';

function App()
{
  return (
		<>
			<Header />
			<section className='main-container hero-container'>
				<SkullScene/>
				{/*<img src={Mercury_icon} className='skull_visual'/>*/}
				<h1 className='mix-blend-difference content line text-justify'>Hack The World.</h1>
			</section>

			<section className='main-container'  style={{ height: 10000 }}>
				<div className='sub-hero-container'>
					<div className='flex-row justify-between flex skull-side-text'>
						<h1>Customizable Hardware.</h1>
						<h1>For Everyone, Everywhere.</h1>
					</div>
				</div>
				<div>
					<h1>One Firmware, Multiple devices.</h1>
					<D3m0nC1Scene/>
				</div>
			</section>
      <Footer/>
    </>
  )
}

export default App;
