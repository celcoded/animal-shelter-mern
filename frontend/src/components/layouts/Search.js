import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';

const Search = () => {
	const [keyword, setKeyword] = useState('');
	let navigate = useNavigate();

	const searchHandler = e => {
		e.preventDefault()

		if(keyword.trim()){
			navigate(`/search/${keyword}`)
		} else{
			navigate(`/`)
		}
	}

	return(
		<form onSubmit={searchHandler} className="d-flex">
			<input className="form-control me-2" type="search" placeholder="Search for a pet" onChange={(e)=>setKeyword(e.target.value)}/>
			<button className="btn btn-outline-light me-2" type="submit"><i className="bi bi-search"></i></button>
		</form>
		)
}

export default Search;