import React, {Fragment, useState, useEffect} from 'react'

import {useDispatch, useSelector} from 'react-redux'
import {useAlert} from 'react-alert'
import {useParams, Link} from 'react-router-dom'

import Loader from '../layouts/loader'
import MetaData from '../layouts/metadata'

import {viewAnimalProfile, newComment, clearErrors} from '../../actions/animalActions'
import {NEW_COMMENT_RESET} from '../../constants/animalConstants'

import InfiniteScroll from 'react-infinite-scroll-component'


const AnimalProfile = () => {

	const alert = useAlert();
	const dispatch = useDispatch();
	let {id} = useParams();

	const {loading, animal, error} = useSelector(state => state.viewAnimal);
	const {loading: commentLoading, error: commentError, success} = useSelector(state => state.newComment);
	const {user} = useSelector(state=>state.user);

	const [commentData, setCommentData] = useState({
		user_name: '',
		comment: ''
	})

	const [showComments, setShowComments] = useState([]);
	const [addLength, setAddLength] = useState([]);
	const [hasMore, setHasMore] = useState(true);

	const {user_name, comment} = commentData;

	useEffect(() => {
		dispatch(viewAnimalProfile(id));
		setShowComments(Array.from({length: 8}));
		setAddLength(Array.from({length: 4}));

		if(error){
			alert.error(error);
			dispatch(clearErrors());
		}

		if(commentError){
			alert.error(commentError);
			dispatch(clearErrors());
		}

		if(success){
			alert.success("COMMENT POSTED")
			dispatch({type: NEW_COMMENT_RESET});
			setCommentData({user_name: '', comment: ''});
		}
	},[dispatch, alert, error, commentError, success, id]);

	const onChange = e => {
		setCommentData({...commentData, [e.target.name]: e.target.value});
	}

	const postComment = () => {
		dispatch(newComment(id, commentData));
		setHasMore(true);
	}

	function fetchData(){
		setTimeout(()=>{
		if(animal.comments.length > (showComments.length+4)){
				setAddLength(Array.from({length: 4}));
				setHasMore(true);
				setShowComments([...showComments, ...addLength]);
		}
		else{
			if((animal.comments.length - showComments.length) < 4){
				setAddLength(Array.from({length: animal.comments.length - showComments.length}));
				setHasMore(false);
				setShowComments([...showComments, ...addLength]);
			}
			else{
				setAddLength([]);
				setHasMore(false);
			}
		}
		}, 1000)
	}

	return(
		<Fragment>
		<MetaData title="PROFILE | Animal"/>
			{loading ? <Loader/> : (
				<Fragment>
					<div className="container">
						<div className="row bg-warning bg-opacity-25">
							<div className="col-md-6 col-sm-12 p-3 my-auto">
								<div className="rounded-3 d-flex mx-auto"
									style={{
										minWidth: 'auto',
										minHeight: '40em',
										maxWidth: '30em',
										maxHeight: 'auto',
										paddingTop: '50%',
										backgroundImage: (animal && animal.image) ? ("url("+animal.image.url+")") : ("../images/dog-default.png"),
										backgroundPosition: 'center',
										backgroundRepeat: 'no-repeat',
										backgroundSize: 'cover'
									}}>
								</div>
							</div>
						<div className=" col-md-6 col-sm-12 bg-light bg-opacity-25">
								{user && (user.role === 'adopter') && (
								<Link to={`/adopt/${id}`} className="btn btn-lg btn-success float-end mt-1" hidden={((animal.adoption && animal.adoption.status === "waiting") && (animal.health && animal.health.status === "cleared"))?false:true}>ADOPT</Link>
								)}
								<hr/>
								<p className="fw-lighter float-start">ID#{animal._id}</p>
								<table className="table table-sm table-hover text-white">
									<tbody>
										<tr>
											<td>NAME</td>
											<td className="fw-bold text-uppercase text-break">{animal.name}</td>
										</tr>
										<tr>
											<td>CATEGORY</td>
											<td className="fw-bold text-uppercase">{animal.category}</td>
										</tr>
										<tr>
											<td>BREED</td>
											<td className="fw-bold text-uppercase">{animal.breed}</td>
										</tr>
										<tr>
											<td>GENDER</td>
											<td className="fw-bold text-uppercase">{animal.gender}</td>
										</tr>
										<tr>
											<td>APPROX. AGE</td>
											<td className="fw-bold">{animal.approx_age}</td>
										</tr>
									</tbody>
								</table>
								{animal.health ? (
									<Fragment>
									<p className="fw-lighter text-uppercase">VETERINARIAN: {animal.health.vet_name}</p>
									<p className="fw-lighter text-uppercase">HEALTH STATUS: <mark>{animal.health.status}</mark></p>
									<div className="overflow-auto text-wrap" style={{maxHeight: "30em"}}>
									<table className="table table-sm table-striped table-hover table-bordered text-white">
										<tbody>
											<tr>
												<td className="fw-bold table-light">DISEASES AND INJURIES</td>
											</tr>
											{animal.health.diseasesInjuries.map(diseaseInjury=>(
												<Fragment key={Math.random()}>
													<tr>
														<td>{diseaseInjury.name}</td>
													</tr>
												</Fragment>
											))}
											
										</tbody>
									</table>
									</div>
									</Fragment>
								):null}
							</div>
						</div>
						<div className="row bg-light bg-opacity-50">
							<div className="px-2 mx-auto">
							<p className="fw-bold">Comment Section</p>
							<div hidden={((animal.adoption && animal.adoption.status === "waiting") && (animal.health && animal.health.status === "cleared"))?false:true}>
							{!user && (
								<input
									className="form-control"
									placeholder="Name"
									id="name"
									name="user_name"
									value={user_name}
									onChange={onChange}/>
								)}
							<textarea
								className="form-control"
								placeholder="Comment..."
								id="comment"
								name="comment"
								value={comment}
								onChange={onChange}
								style={{minHeight: '5em'}}/>
							<button className="btn btn-primary mb-2" onClick={postComment} disabled={loading && commentLoading ? true : false}>POST</button>
							<p className="float-end fw-light"><small>{comment.length}/1000</small></p>
							</div>
							{animal.comments && (
								<InfiniteScroll
									dataLength={showComments.length}
									next={fetchData}
									hasMore={animal.comments.length < 9 ? false : hasMore}
									loader={<p>Loading...</p>}
									endMessage={<p>No more items to load.</p>}>
									<div className="row mx-5">
										
										{showComments.map((i,index) => (animal &&
											(animal.comments.length-1) < index ? null : ( 
											<div key={Math.random()} className="bg-light bg-opacity-75 p-0 pb-1 m-3 rounded-bottom mx-auto">
												<div className="bg-warning bg-opacity-75 px-1">
												<p className="float-start fw-bold">{animal.comments[index].user_name}</p>
												{animal.comments[index].user_id && (
													<p className="float-start fw-light ps-1"><small>ID#{animal.comments[index].user_id}</small></p>
												)}
												<p className="float-end text-light"><small>{new Date(animal.comments[index].date).toLocaleDateString()}</small></p>
												<br/><hr/>
												</div>
												<p className="lh-sm px-1 text-break text-dark">{animal.comments[index].comment}</p>
											</div>
										)))}
									</div>
								</InfiniteScroll>
							)}
							</div>
						</div>
					</div>
				</Fragment>
			)}
		</Fragment>
		)
}

export default AnimalProfile