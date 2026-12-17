export default async function checkForFile(url){
  // returns the url if present
  let resp
  try {
    resp = await fetch(url, {method: "HEAD"})
  } catch(err){
    console.log( 'Remote file inacessible!!', err )
  }
  return (resp && resp.status == 200) ? url : false
}
