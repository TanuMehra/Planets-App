import Slider from 'react-slick'

import './index.css'
import PlanetItem from '../PlanetItem'

const PlanetsSlider = props => {
  const {planetsList} = props
  const settings = {
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
  }
  return (
    <div className="main-container">
      <h1 className="main-heading">PLANETS</h1>
      <div data-testid="planets" className="planetsList-container">
        <Slider {...settings}>
          {planetsList.map(eachPlanet => (
            <PlanetItem details={eachPlanet} key={eachPlanet.id} />
          ))}
        </Slider>
      </div>
    </div>
  )
}

export default PlanetsSlider
