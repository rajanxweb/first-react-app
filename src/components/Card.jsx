import React from 'react'
import './Card.css'

const Card = (props) => {
  return (
    <div>
      <img src="https://imgs.search.brave.com/mwePITSE8Y7IXxb4jAtspWq8-KS4IA1Gw2V124OWNHg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDcv/NDQ0Lzk0Mi9zbWFs/bC9tYW4tZG9pbmct/d2ViLWNvZGluZy0z/ZC1pbGx1c3RyYXRp/b24tbWFuLWRldmVs/b3Blci13b3JraW5n/LW9uLXByb2plY3Qt/M2QtaWxsdXN0cmF0/aW9uLXBuZy5wbmc" 
      width={333}/>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
