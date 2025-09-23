import Sun from '../assets/sun.svg'
import Water from '../assets/water.svg'


const quantityLabel = {
	1: 'peu',
	2: 'modérément',
	3: 'beaucoup'
}

function CareScale({ scaleValue, careType }) {

  function handleClick() {
    alert(`Cette plante requiert ${quantityLabel[scaleValue]} ${careType === 'light' ? 'de lumière' : "d'arrosage"}`)
  }

	const icons = []
	const scaleType = careType === 'light' ? (
			<img src={Sun} alt='sun-icon' />
		) : (
			<img src={Water} alt='water-icon' />
		)

	for (let i = 0; i < scaleValue; i++) {
		icons.push(<span key={i}>{scaleType}</span>)
	}

	return <div onClick={handleClick}>{icons}</div>
}

export default CareScale
