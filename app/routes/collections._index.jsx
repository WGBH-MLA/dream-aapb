import SummaryBox from "../components/SummaryBox"
import { useLoaderData } from 'react-router'
import TVMenu from "../components/TVMenu"
import { collectionToTVProgram } from "../utils/toTVProgram"
import { getCollections, getFeaturedCollections } from "../utils/fetch"

export const loader = async () => {
  let featured = await getFeaturedCollections()
  let collections = await getCollections("limit=9999")

  // console.log('lecto', collections)
  if (collections) {
    collections = collections.map((collection) => collectionToTVProgram(collection))
  }
  if (featured) {
    featured = featured.map((collection) => collectionToTVProgram(collection))
  }

  let data
  data = {
    featured_collections: featured,
    collections,
  }

  return data
}

export default function Collections() {
  let data = useLoaderData()
  return (
    <div className="body-container">
      <SummaryBox
        title="Collections"
        text={
          <>
            The American Archive of Public Broadcasting contains more than 300,000
            digitized radio and television programs and ancillary broadcast materials.
            Some of these items have been curated into special collections organized
            into five broad categories:{" "}
            <a href="/featured-collections">Featured Collections</a>,{" "}
            <a href="/stations-organizations-collections">Stations and Organizations</a>,{" "}
            <a href="/program-collections">Programs</a>,{" "}
            <a href="/events-interviews-collections">Historical Events and Interviews</a>, and{" "}
            <a href="/topics-themes-collections">Topics and Themes</a>.
          </>
        }
      />
      <TVMenu title="Featured Collections" programs={data.featured_collections} showDesc={true} />
      <TVMenu title="Stations and Organizations" programs={data.collections} seeAllURL="/stations-organizations-collections" />
      <TVMenu title="Historical Events and Interviews" programs={data.collections} seeAllURL="/events-interviews-collections" />
      <TVMenu title="Topics and Themes" programs={data.collections} seeAllURL="/topics-themes-collections" />
      <TVMenu title="Browse All" programs={data.collections} seeAllURL="/browse-collections" />
    </div>
  )
}