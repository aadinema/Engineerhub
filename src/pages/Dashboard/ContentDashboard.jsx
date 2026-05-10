import { useEffect, useState } from 'react'
import { fetchContentBlocks, upsertContentBlock } from '../../api/content'
import { useAuth } from '../../context/useAuth'

const ContentDashboard = () => {
  const { session } = useAuth()
  const [blocks, setBlocks] = useState([])
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    fetchContentBlocks(session.accessToken)
      .then((response) => {
        if (active) setBlocks(response.data)
      })
      .catch(() => {
        if (active) setNotice('Unable to fetch content blocks.')
      })

    return () => {
      active = false
    }
  }, [session.accessToken])

  const handleSave = async (event) => {
    event.preventDefault()
    try {
      await upsertContentBlock(session.accessToken, { key, value })
      setNotice('Content block saved.')
      setKey('')
      setValue('')
      const response = await fetchContentBlocks(session.accessToken)
      setBlocks(response.data)
    } catch {
      setNotice('Failed to save content block.')
    }
  }

  return (
    <section className="container mx-auto px-4 pt-28 pb-16 md:pb-24">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Content Management</h1>
      <form className="rounded-xl border border-border p-4 mb-6 space-y-4" onSubmit={handleSave}>
        <input
          value={key}
          onChange={(event) => setKey(event.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm"
          placeholder="content key (example: hero.headline)"
        />
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm"
          rows={4}
          placeholder="content value"
        />
        <button className="rounded-lg bg-primary text-primary-foreground px-5 py-2.5 font-semibold hover:bg-primary/90 transition-colors">
          Save Block
        </button>
      </form>

      {notice ? <p className="mb-4 text-sm text-muted-foreground">{notice}</p> : null}
      <div className="rounded-xl border border-border divide-y divide-border">
        {blocks.map((block) => (
          <div key={block._id} className="p-4">
            <p className="text-sm font-semibold">{block.key}</p>
            <pre className="text-xs text-muted-foreground whitespace-pre-wrap">{JSON.stringify(block.value, null, 2)}</pre>
          </div>
        ))}
        {blocks.length === 0 ? <p className="p-4 text-sm text-muted-foreground">No content blocks available.</p> : null}
      </div>
    </section>
  )
}

export default ContentDashboard
