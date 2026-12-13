import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import FileCard from '../components/FileCard'
import FolderCard from '../components/FolderCard'

function FolderPage() {
  const { '*': currentPath } = useParams()
  const cleanPath = (currentPath || '').replace(/^\/|\/$/g, '')
  const normalizedPath = `/${cleanPath}/`
  const segments = cleanPath.split('/').filter(Boolean)
  const name = segments[segments.length - 1] || ''
  const parentLink = segments.length > 1 ? `/folder/${segments.slice(0, -1).join('/')}` : '/'

  const [items, setItems] = useState([])
  const [nextBookmark, setNextBookmark] = useState()
  const [requestedBookmark, setRequestedBookmark] = useState()
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    setItems([])
    setNextBookmark(undefined)
    setRequestedBookmark(undefined)
    setHasMore(true)
  }, [normalizedPath])

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        selector: {
          parent: normalizedPath,
          created: { "$gt": null }
        },
        sort: [{ created: "desc" }],
        fields: [ "_id", "created", "type", "filename", "parent", "size" ],
        bookmark: requestedBookmark,
        limit: 24
      })
    }).then(x=>x.json())
      .then(data=>{
        setItems(prev => {
          const seen = new Set(prev.filter(d => d.type === 'folder').map(d => d.filename))
          return [...prev, ...data.docs.filter(d => d.type !== 'folder' || (!seen.has(d.filename) && seen.add(d.filename)))]
        })
        setNextBookmark(data.bookmark)
        setHasMore(data.docs.length === 24)
      })
   }, [requestedBookmark, normalizedPath])


  return (
    <>
      <input type="search" placeholder={`Chercher un document dans ${name}...`} />
      <h2>
        <Link to={parentLink} role="button" className="secondary outline back">←</Link>
        {name}
      </h2>
      <div className="files">
        {items.map((doc, i) =>
          doc.type === 'folder'
            ? <FolderCard key={doc._id || i} path={`${normalizedPath}${doc.filename}/`} />
            : <FileCard {...doc} key={doc._id || i} />
        )}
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
