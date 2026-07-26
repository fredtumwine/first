import React from 'react'
import { Link } from 'react-router-dom'

function All() {
  return (
    <div>
        <Link to='/user'>manage users</Link><br />
        <Link to='/patient'>manage patient</Link><br />
        <Link to='/doctor'>manage doctor</Link><br />
        <Link to='/appointment'>manage appointment</Link><br />


    </div>
  )
}

export default All