import React from 'react'
import {Helmet} from 'react-helmet'

const MetaData = ({title}) => {
	return (
		<Helmet>
			<title>{`${title} - ANIMAL SHELTER`}</title>
		</Helmet>
		)
}

export default MetaData