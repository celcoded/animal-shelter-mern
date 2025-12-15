import React, {Fragment, useState, useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useParams} from 'react-router-dom'
import {useAlert} from 'react-alert'

import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

import AdoptableAnimals from './animal/AdoptableAnimals'
import SearchedAnimals from './animal/SearchedAnimals'
import Loader from './layouts/loader'
import MetaData from './layouts/metadata'

import {getAdoptableAnimals} from '../actions/animalActions'

import InfiniteScroll from 'react-infinite-scroll-component'

const Index = () => {

	const alert = useAlert();
	const dispatch = useDispatch();
	let {keyword} = useParams();

	const {loading, searchAnimals, animals, breeds, error} = useSelector(state => state.adoptableAnimals);

	const [showAnimals, setShowAnimals] = useState(Array.from({length: 8}));
	const [addLength, setAddLength] = useState([]);
	const [hasMore, setHasMore] = useState(true);

	const [category, setCategory] = useState('');
	const [breed, setBreed] = useState('');
	const [approx_age, setApproxAge] = useState([1, 20]);
	const [gender, setGender] = useState('')

	const createSliderWithTooltip = Slider.createSliderWithTooltip;
	const Range = createSliderWithTooltip(Slider.Range);

	useEffect(() => {
		dispatch(getAdoptableAnimals(keyword,category,breed,approx_age,gender));
		setShowAnimals(Array.from({length: 8}));
		setAddLength(Array.from({length: 4}));
	
		if(error){
			alert.error(error);
		}
	},[dispatch, alert, error, keyword, category, breed, approx_age, gender]);

	function fetchData(){
		setTimeout(()=>{
		if(animals.length > (showAnimals.length+4)){
				setAddLength(Array.from({length: 4}));
				setHasMore(true);
				setShowAnimals([...showAnimals, ...addLength]);
		}
		else{
			if((animals.length - showAnimals.length) < 4){
				setAddLength(Array.from({length: animals.length - showAnimals.length}));
				setHasMore(false);
				setShowAnimals([...showAnimals, ...addLength]);
			}
			else{
				setAddLength([]);
				setHasMore(false);
			}
		}
		}, 1000)
	}

	const setCategoryAndBreed = (ctg) =>{
		if(category !== ctg){	
			setCategory(ctg);
			setBreed('');
		}
	}

	const resetFilter = () =>{
		setCategory('');
		setBreed('');
		setGender('');
		setApproxAge([1,20]);
	}
	return(
		<Fragment>
		<MetaData title="HOME"/>
			{loading ? <Loader/> : (
				<Fragment>
					{keyword ? (
						<Fragment>
							<div className="container-fluid">
							<div className="row">
								<div className="col-sm-5 col-lg-3 py-3 bg-light bg-opacity-50">
									<div className="position-sticky top-0 py-3 mx-1">
										<h3>FILTER</h3>
										<p className="text-center fw-bold">Category</p>
										<ul className="list-group list-group-flush">
											<button onClick={()=>setCategoryAndBreed("dog")} className="list-group-item btn-outline-warning">DOG</button>
											<button onClick={()=>setCategoryAndBreed("cat")} className="list-group-item btn-outline-warning">CAT</button>
										</ul>
										{category&&(
											<Fragment>
												<p className="text-center fw-bold">Breed</p>
												<ul className="list-group list-group-flush overflow-auto" style={{maxHeight: "10em"}}>
													{breeds && breeds.map(breed=>(
														<button key={breed._id} onClick={()=>setBreed(breed.breed)} className="list-group-item btn-outline-warning text-uppercase">{breed.breed}</button>
														))}
												</ul>
											</Fragment>
										)}
										<p className="text-center fw-bold">Gender</p>
										<ul className="list-group list-group-flush">
											<button onClick={()=>setGender("female")} className="list-group-item btn-outline-warning">FEMALE</button>
											<button onClick={()=>setGender("male")} className="list-group-item btn-outline-warning">MALE</button>
										</ul>
										<p className="text-center fw-bold">Age Range</p>
										<Range
											className="bg-light bg-opacity-50"
											marks={{1: `1`, 5: `5`, 10: `10`, 15: `15`, 20: `20`}}
											min={1}
											max={20}
											defaultValue={[1,20]}
											tipFormatter={value=>value}
											tipProps={{placement: "bottom", visible: true}}
											value={approx_age}
											onChange={approx_age=>setApproxAge(approx_age)}/>
										<button onClick={()=>resetFilter()} className="btn btn-outline-light my-5 float-end"><i className="bi bi-arrow-counterclockwise" style={{fontSize: "2em"}}></i></button>
										<p className="fw-light p-0 m-0 mt-5"><small>{category&&"Category: "+category}</small></p>
										<p className="fw-light p-0 m-0"><small>{breed&&"Breed: "+breed}</small></p>
										<p className="fw-light p-0 m-0"><small>{gender&&"Gender: "+gender}</small></p>
										<p className="fw-light p-0 m-0"><small>{approx_age&&"Age Range: "+approx_age}</small></p>
										</div>
								</div>
								<div className="col-sm-7 col-lg-9">
										<section id="animals">
											<InfiniteScroll
												dataLength={showAnimals.length}
												next={fetchData}
												hasMore={animals.length < 9 ? false : hasMore}
												loader={<p>Loading...</p>}
												endMessage={<p >No more items to load.</p>}>
												<div className="row">
													
													{showAnimals.map((i,index) => (searchAnimals &&
														(searchAnimals.length-1) < index ? null : ( 
														<SearchedAnimals key={index} animal={searchAnimals[index]}/>)))}

												</div>
											</InfiniteScroll>
										</section>
								</div>
							</div>
							</div>
						</Fragment>
						) : (
						<Fragment>
							<div className="container-fluid">
								<section id="animals">
									{<InfiniteScroll
										dataLength={showAnimals.length}
										next={fetchData}
										hasMore={animals.length < 9 ? false : hasMore}
										loader={<p>Loading...</p>}
										endMessage={<p>No more items to load.</p>}>
										<div className="row">
											
											{showAnimals.map((i,index) => (animals &&
												(animals.length-1) < index ? null : ( 
												<AdoptableAnimals key={index} animal={animals[index]}/>)))}

										</div>
									</InfiniteScroll>}
								</section>
							</div>
						</Fragment>
					)}
							
				</Fragment>
			)}
		</Fragment>
		)
}

export default Index