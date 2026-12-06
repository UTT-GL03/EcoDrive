import { useState, useEffect } from 'react'
import FolderCard from '../components/FolderCard'

function RootPage() {

  const [folders, setFolders] = useState([])

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_all_docs?include_docs=true')
      .then(x=>x.json())
      .then(data=>{
        const files = data.rows.flatMap(r => r.doc.elements || r.doc.files || [r.doc])
        setFolders(
          Object.values(
            [...new Set(files.map(f => f.path))]
          ),
        )    
      })
   }, [])


  return (
    <>
      <input type="search" placeholder="Chercher un document..." />
      <h2>Racine</h2>
      <div className="files">
        {folders.map(path => <FolderCard key={path} path={path} />)}
      </div>
    </>
  )
}

export default RootPage