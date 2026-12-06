import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { icons, formatDate, folderName } from '../utils'

function FilePage() {
  const { filename } = useParams()
  const [file, setFile] = useState([])

 useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_all_docs?include_docs=true')
      .then(x=>x.json())
      .then(data=>{
        const files = data.rows.flatMap(r => r.doc.elements || r.doc.files || [r.doc])
        setFile(
          Object.values(
           files.find(f => f.filename === filename)
          ),
        )    
      })
   }, [])
  
  
  if (!file) {
    return <p>Fichier introuvable. <Link to="/">Retour à la racine</Link></p>
  }

  return (
    <article>
      <header>
        {console.log(file)}
        <Link to={`/folder/${folderName(file[0])}`} role="button" className="secondary">
          ✕ Fermer
        </Link>
      </header>
      <div className="icon big">{icons[file[2]]}</div>
      <h2>{file.filename}</h2>
      <p>Taille : {file[4]}</p>
      <p>Ajouté le <time>{formatDate(file[1])}</time></p>
      <p>Dossier : {file[0]}</p>
    </article>
  )
}

export default FilePage