import { useState, useEffect } from 'react'
import FolderCard from '../components/FolderCard'

function RootPage() {

  const [folders, setFolders] = useState([])
  const [nextBookmark, setNextBookmark] = useState()
  const [requestedBookmark, setRequestedBookmark] = useState()
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { created: { "$gt": null } },
          sort: [{ created: "desc" }],
          fields: [ "_id", "created", "type", "filename", "path", "size"],
          bookmark: requestedBookmark,
          limit: 24
        })
    }).then(x=>x.json())
      .then(data=>{
        setFolders(prev => [...new Set([...prev, ...data.docs.map(f => f.path)])])
        setNextBookmark(data.bookmark)
        setHasMore(data.docs.length === 24)
      })
   }, [requestedBookmark])

  return (
    <>
      <input type="search" placeholder="Chercher un document..." />
      <h2>Racine</h2>
      <div className="files">
        {folders.map(path => <FolderCard key={path} path={path} />)}
      </div>
      {hasMore && (
        <button type="submit" onClick={ () => setRequestedBookmark(nextBookmark) }>
        Suivant
        </button>
      )}
    </>
  )
}

export default RootPage