import Sun from '../assets/sun.svg'
import Water from '../assets/water.svg'

function CareScale({ scaleValue, careType }) {
	const icons = []
	const scaleType = careType === 'light' ? (
			<img src={Sun} alt='sun-icon' />
		) : (
			<img src={Water} alt='water-icon' />
		)

	for (let i = 0; i < scaleValue; i++) {
		icons.push(<span key={i}>{scaleType}</span>)
	}

	return <div>{icons}</div>
}

export default CareScale
