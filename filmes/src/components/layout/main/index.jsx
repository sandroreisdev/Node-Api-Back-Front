import { useEffect, useState } from 'react'
import './style.css'
import axios from 'axios'

export const Main = () => {

    const [filmes, setFilmes] = useState([])

    useEffect(() => {
        axios.get('http://localhost:8081')
            // .then((res) => console.log(res.data))            
            .then((res) => {
                console.log(res.data)
                setFilmes(res.data)
            } ) 
    },[])

    return(
        <main>
            {/* <h1>Nossos filmes</h1> */}
             <h1>Nossos filmes</h1>

             <div className='container-cards'>
                {filmes.map((filme) => (
                    <div className="card">                        
                        <img src={filme.image} alt="" />
                    </div>
                ))}

             </div>
        </main>
    )
}