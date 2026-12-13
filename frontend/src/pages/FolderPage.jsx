import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import FileCard from '../components/FileCard'
import { folderName } from '../utils'

function FolderPage() {
  const { folderName: name } = useParams() 
  const [files, setFiles] = useState([])
  const [nextBookmark, setNextBookmark] = useState()
  const [requestedBookmark, setRequestedBookmark] = useState()
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        selector: {
          path: `/${name}`,
          created: { "$gt": null }
        },
        sort: [{ created: "desc" }],
        fields: [ "_id", "created", "type", "filename", "path", "size" ],
        bookmark: requestedBookmark,
        limit: 24
      })
    }).then(x=>x.json())
      .then(data=>{
        setFiles(prev => [...prev, ...data.docs])
        setNextBookmark(data.bookmark)
        setHasMore(data.docs.length === 24)
      })
   }, [requestedBookmark])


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
      {hasMore && (
        <button type="submit" onClick={ () => setRequestedBookmark(nextBookmark) }>
          Suivant
        </button>
      )}
    </>
  )
}

export default FolderPage