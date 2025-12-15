import React, {Fragment} from 'react';
import {Link} from 'react-router-dom';

const DashboardHeader = () => {

	return(
		<Fragment>
			<nav className="navbar navbar-expand-lg navbar-dark bg-dark bg-opacity-50">
				<div className="container-fluid">
					<Link to={`/dashboard`} className="navbar-brand">Dashboard</Link>
					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#dashboardNavbarContents" aria-controls="dashboardNavbarContents" aria-expanded="false">
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="dashboardNavbarContents">
						<ul className="navbar-nav fw-bold">
							<li className="nav-item">										
								<Link to={`/authorized/animals`} className="nav-link">Animals</Link>
							</li>
							<li className="nav-item">										
								<Link to={`/authorized/adopters`} className="nav-link">Adopters</Link>
							</li>
							<li className="nav-item">										
								<Link to={`/authorized/personnels`} className="nav-link">Personnels</Link>
							</li>
							<li className="nav-item">										
								<Link to={`/authorized/diseases-injuries`} className="nav-link">Disease and Injuries</Link>
							</li>
							<li className="nav-item">										
								<Link to={`/authorized/checkup-list`} className="nav-link">Checkup</Link>
							</li>
							<li className="nav-item">										
								<Link to={`/authorized/adoption-list`} className="nav-link">Adoption Applications</Link>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</Fragment>
		)
}

export default DashboardHeader;