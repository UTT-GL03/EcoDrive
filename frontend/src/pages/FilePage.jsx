import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { icons, formatDate, folderName } from '../utils'

function FilePage() {
  const { filename } = useParams()
  const [file, setFile] = useState(null)

 useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { filename, created: { "$gt": null } },
          fields: [ "_id", "created", "type", "filename", "path", "size" ],
          limit: 1
        })
    }).then(x=>x.json())
      .then(data=>{
        setFile(data.docs[0] || null)
      })
   }, [filename])
  
  
  if (!file) {
    return <p>Fichier introuvable. <Link to="/">Retour à la racine</Link></p>
  }

  return (
    <article>
      <header>
        <Link to={`/folder/${folderName(file.path)}`} role="button" className="secondary">
          ✕ Fermer
        </Link>
      </header>
      <div className="icon big">{icons[file.type]}</div>
      <h2>{file.filename}</h2>
      <p>Taille : {file.size}</p>
      <p>Ajouté le <time>{formatDate(file.created)}</time></p>
      <p>Dossier : {file.path}</p>
    </article>
  )
}
export default FilePage