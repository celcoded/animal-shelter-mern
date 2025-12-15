import React, {Fragment} from 'react';
import {Link} from 'react-router-dom';

const Animal = ({animal}) => {
	return (
		<Fragment>
			<div className="col-xl-3 col-lg-4 col-sm-6 d-flex flex-row">
				<div className="card bg-white mx-auto my-3" style={{maxwidth: '25em', '--bs-bg-opacity': '.2'}}>
					<div className="card-img-top overflow-hidden rounded-3 d-flex align-items-center mb-3 bg-secondary"
						style={{
							height: '23em',
						}}>
						<img className="mx-auto"
							style={{
								minWidth: '20em',
								maxWidth: '25em',
								maxHeight: 'auto',
							}}
							alt="Animal"
							src={animal.image.url}/>
					</div>

					<div className="card-body">
						<p className="text-white text-center text-uppercase fw-bolder fs-3 bg-warning bg-opacity-25">{animal.name}</p>
						<Link to={`/animal/${animal._id}`} id="animal_view_btn" className="btn btn-warning d-grid">VIEW DETAILS</Link>
					</div>
				</div>
				
			</div>
		</Fragment>
		)
}

export default Animal