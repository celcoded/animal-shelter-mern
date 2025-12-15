import React, {Fragment} from 'react'

const Loader = () => {
	return(
		<Fragment>
			<div className="m-auto spinner-grow" role="status"
				style={{
					width: '30em',
					height: '30em',
					color: 'transparent',
					backgroundImage: `url("https://res.cloudinary.com/dluizqkwx/image/upload/v1649929167/as-mern/paw_nbkd6e.png")`,
					backgroundPosition: 'center'
				}}>
			</div>
			<p className="mx-auto my-0 fs-2 text-white">Please wait...</p>
		</Fragment>
		)
}

export default Loader