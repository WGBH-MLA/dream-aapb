import { useState } from "react"
import { useNavigate, useLoaderData } from "react-router"
import LayoutSearch from "../components/LayoutSearch"
import TVMenu from "../components/TVMenu"

import { exhibitToTVProgram, collectionToTVProgram } from "../utils/toTVProgram"
import { getCollections, getExhibits, getLatestBlogPosts } from "../utils/fetch"

export const loader = async () => {
  let collections = await getCollections("order=random")
  let exhibits = await getExhibits("order=random")
  let blog_posts = await getLatestBlogPosts()

  if(collections){
    collections = collections.map((collection) => collectionToTVProgram(collection) )
  } else {
    collections = []
  }
  if(exhibits) {
    exhibits = exhibits.map((exhibit) => exhibitToTVProgram(exhibit) )
  } else {
    exhibits = []
  }

  let data = {
    collections: collections,
    exhibits: exhibits,
    blog_posts: blog_posts,
    esIndex: process.env.ES_INDEX,
  }

  return data
}

export default function Index() {
  let data = useLoaderData()
  
  let navigateHook = useNavigate()
  const [search, setSearch] = useState("")
  const handleLayoutSearch = (val) => {
    setSearch(val)
  }

  let blog_posts

  if(data.blog_posts){
    blog_posts = data.blog_posts.map((post, i) => {
      let dateString
      let postDate = new Date(post.date)
      if(postDate){
        dateString = postDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })    
      }

      return (
        <div key={i} className="blog-post-item">
          <span className="blog-post-date">
            { dateString }
          </span>
          <h3 className="blog-post-title">
            <a href={post.link} target="_blank" rel="noreferrer"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}/>
          </h3>
        </div>
      )
      
    })
  }

  return (
    <>
      <div className="homepage-search">
        <h2>
          Discover historic programs of publicly funded radio and television across America. Watch and listen.
        </h2>
        <LayoutSearch
          esIndex={ data.esIndex }
          navigateHook={ navigateHook }
          handleChange={ handleLayoutSearch }
          searchQuery={ search }
          placeholder="Search by program, location, or topic"
        />
      </div>
      <div className='body-container'>
        <TVMenu title="Collections" programs={ data.collections } seeAllURL="/collections" />
        <TVMenu title="Exhibits" programs={ data.exhibits } seeAllURL="/exhibits" />
      </div>
       <div className="body-container">
        <a href="/organizations">
          <img src="/homepage-map.png" className="map-image" />
        </a>
        <div className="blog-posts-outer">
          <h2>Blog</h2>
          <div className="blog-posts-container">
            { blog_posts }
          </div>
        </div>
      </div>
    </>
  )
}
