// import BarTitle from "../components/BarTitle"
// import { useLoaderData } from 'react-router'
// import TVMenu from "../components/TVMenu"
// import { collectionToTVProgram } from "../utils/toTVProgram"
// import { getCollections } from "../utils/fetch"

// export const loader = async () => {
//   let educator_resources = await getEducatorResources("order=title")
//   let programs = []
//   if(educator_resources){
//     programs = educator_resources.map((educator_resources) => educatorResourcesToTVProgram(educator_resources) )
//   }

//   let data
//   data = {
//     radio_and_tv: programs
//   }

//   return data
// }

// export default function Collections() {
//   let data = useLoaderData()
//   return (
//     <div className="body-container">
//       <a className="top-back-link-nav" href="/educator-resources">&lt; Back to Educator Resources</a>
//       <BarTitle title="Browse All" />
//       <TVMenu programs={ data.radio_and_tv } layout="grid" />
//     </div>
//   )
// }
