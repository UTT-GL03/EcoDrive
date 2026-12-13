import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { icons, formatDate, folderName } from '../utils'

function FilePage() {
  const { '*': filePath } = useParams()
  const segments = (filePath || '').split('/').filter(Boolean)
  const filename = segments[segments.length - 1] || ''
  const parent = segments.length > 1 ? `/${segments.slice(0, -1).join('/')}/` : '/'
  const [file, setFile] = useState(null)

 useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { filename, parent, created: { "$gt": null } },
          fields: [ "_id", "created", "type", "filename", "parent", "size" ],
          limit: 1
        })
    }).then(x=>x.json())
      .then(data=>{
        setFile(data.docs[0] || null)
      })
   }, [filename, parent])
  
  
  if (!file) {
    return <p>Fichier introuvable. <Link to="/">Retour à la racine</Link></p>
  }

  return (
    <article>
      <header>
        <Link to={file.parent && file.parent !== '/' ? `/folder/${file.parent.replace(/^\/|\/$/g, '')}` : '/'} role="button" className="secondary">
          ✕ Fermer
        </Link>
      </header>
      <div className="icon big">{icons[file.type]}</div>
      <h2>{file.filename}</h2>
      <p>Type : {file.type}</p>
      <p>Taille : {file.size}</p>
      <p>Ajouté le <time>{formatDate(file.created)}</time></p>
      <p>Dossier : {file.parent}</p>
    </article>
  )
}
export default FilePage