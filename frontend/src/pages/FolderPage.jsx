import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import FileCard from '../components/FileCard'
import { folderName } from '../utils'

function FolderPage() {
  const { folderName: name } = useParams() 
  const [files, setFiles] = useState([])

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_all_docs?include_docs=true')
      .then(x=>x.json())
      .then(data=>{
        const files = data.rows.flatMap(r => r.doc.elements || r.doc.files || [r.doc])
        setFiles(
          Object.values(
            files.filter(f => folderName(f.path) === name)
          ),
        )    
      })
   }, [])


  return (
    <>
      <input type="search" placeholder={`Chercher un document dans ${name}...`} />
      <h2>
        <Link to="/" role="button" className="secondary outline back">←</Link>
        {name}
      </h2>
      <div className="files">
        {files.map((x, i) => 
           <FileCard {...x} key={i} filename={x.filename}  folderName={x.folderName} /> )}
      </div>
    </>
  )
}

export default FolderPage