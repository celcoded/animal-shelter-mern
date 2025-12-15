import React, {Fragment} from 'react';
import {Link} from 'react-router-dom';

import {useSelector, useDispatch} from 'react-redux';
import {useAlert} from 'react-alert';

import {logout} from '../../actions/userActions';

import Search from './Search'

const Header = () => {

	const alert = useAlert();
	const dispatch = useDispatch();

	const {user, loading} = useSelector(state=>state.user);

	const logoutHandler = () => {
		dispatch(logout());
		alert.success("LOGGED OUT");
	}
	return(
		<Fragment>
			<nav className="navbar navbar-expand-lg navbar-dark bg-warning bg-opacity-50">
				<div className="container-fluid">
					<Link to={`/`} className="navbar-brand">Animal Shelter</Link>
					<Search/>

					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContents" aria-controls="navbarContents" aria-expanded="false">
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="navbarContents">
						<ul className="navbar-nav fw-bold">
							
							{user ? (
								<Fragment>
									<Link to={user.role === 'adopter' ? `/adopter/profile` : `/dashboard`} className="nav-item btn-outline-light bg-light bg-opacity-25 rounded-3 mt-1">
										<div className="float-start overflow-hidden rounded-3 align-items-center bg-secondary"
											style={{
												width: '2.3em',
												height: '2.3em'
												}}
											><img
												style={{
													maxWidth: '2.3em',
													maxHeight: 'auto',
												}}
												alt="User"
												src={user.image && user.image.url}/>
										</div>
										<p className="m-1 float-start text-uppercase">{user.name}<small className="fw-light"> | {user.role} {user.role !== "adopter" && (" | Dashboard")}</small></p>
									</Link>
									<li className="nav-item">
										<Link to={`/`} className="nav-link">Home</Link>
									</li>
									<li className="nav-item">
										<Link to={`/`} className="nav-link" onClick={logoutHandler}>Logout</Link>
									</li>
								</Fragment>
							): !loading && (
								<Fragment>
									<li className="nav-item">
										<Link to={`/`} className="nav-link">Home</Link>
									</li>
									<li className="nav-item">
										<Link to={`/login`} className="nav-link">Login</Link>
									</li>
									<li className="nav-item">
									<Link to={`/register`} className="nav-link">Register</Link>
									</li>
									<li className="nav-item">
										<Link to={`/personnel/register`} className="nav-link">Register | Personnels</Link>
									</li>
								</Fragment>
							)}
							
						</ul>
					</div>
				</div>
			</nav>
		</Fragment>
		)
}

export default Header;