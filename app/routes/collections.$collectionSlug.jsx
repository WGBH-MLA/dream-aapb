import { useLoaderData } from 'react-router'
import { getPageBySlug } from '../utils/fetch'
import { getRecords } from '../utils/getRecord'
import { renderCollection } from '../classes/collectionPresenter'
import Guid from '../classes/Guid'
import { extractMeta } from '../utils/meta'

export const loader = async ({
  params,
  request,
}) => {

  let serverURL = process.env.AAPB_API_URL || "http://aapb-api/api/v2"
  let esIndex = process.env.ES_INDEX || "hot-aapb"
  let esURL = process.env.ES_URL || "https://elastic.dev.wgbh-mla.org"
  let apiKey = process.env.ES_API_KEY || "bjVNcTVwc0JXX1JRWThNV091ZTc6WDdiUG0tVHl5dlE2M2dYaUctcnFodw=="
  
  let collection
  collection = await getPageBySlug('aapb_collections.AAPBCollection', params.collectionSlug)

  let featuredRecords = {}
  if(collection.featured_items.length > 0){
    // collect the guids they said
    collection.featured_items = collection.featured_items.map((item) => ({...item, guid: new Guid(item.value.guids[0]) }) )

    // get some records they said
    let records = await getRecords(collection.featured_items.map((fi) => fi.guid.guid), esURL, esIndex, apiKey)
    let esGuids = records.map((r) => r.guid)

    // mix em back in to the collection they said
    collection.featured_items = collection.featured_items.filter((fi) => esGuids.includes(fi.guid.guid) ).map((item) => ({...item, record: records.find((r) => r.guid == item.guid.guid) }) )
  }

  return { collection, serverURL, esIndex, esURL, apiKey }
}

export const meta = ({ data }) => {
  let collection = data?.collection

  if (!collection) {
    return [
      { title: 'American Archive of Public Broadcasting' },
      {
        name: 'description',
        content: 'Special Collection from AAPB',
      },
    ]
  }
  return [
    { title: `${collection.title} | American Archive of Public Broadcasting` },
    {
      name: 'description',
      content:
        collection?.meta?.search_description || 'AAPB Collection',
      charset: "utf-8"
    },
    ...extractMeta(data.serverURL, collection),
  ]
}

export default function Collection() {
  const data = useLoaderData()
  const esConfig = {
    esURL: data.esURL,
    esIndex: data.esIndex,
    apiKey: data.apiKey,
  }
  return renderCollection(data.collection, esConfig)
}
