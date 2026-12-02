import LayoutSearch from "../components/LayoutSearch"
import BarTitle from "../components/BarTitle"
import LinkBankFooter from '../components/LinkBankFooter';
import HeaderBar from "../components/HeaderBar"

export default function About() {
  return (
    <div className="body-container">
      <BarTitle title="About the AAPB" />
      <div className="skinny-body-container">
      <p>The American Archive of Public Broadcasting (AAPB) is a collaboration between GBH and the Library of Congress dedicated to digitally preserving and providing access to the rich history of public media in the United States. The AAPB supports a national effort to preserve significant historical content created by public media organizations, particularly content at risk of being lost. GBH leads the development and public access of the Archive, while the Library of Congress provides long-term digital preservation.</p>
      <p>Explore more than 350,000 historic radio and television programs and related materials from over 550 public media organizations. From groundbreaking political moments to the everyday experiences of communities across the country, these broadcasts offer a unique window into America's past, capturing the stories, voices, and perspectives of the 1950s to today.
      </p>
      <div className="welcome-video-container">
        <iframe src="https://www.youtube.com/embed/naHLlt-nT98?si=Aip8ShMlqOGm9t3k" />
        <p><b>
          Explore the collection and discover the remarkable range of stories, voices, and perspectives captured by American public media.
        </b></p>
        <p>
          If this video inspires you, please consider supporting our work to preserve our stories for future generations: <a href="https://americanarchive.donorsupport.org/" target="_blank" rel="noopener noreferrer">
            https://americanarchive.donorsupport.org/
          </a>
        </p>
      </div>
    </div>
      <div className="skinnier-content">
        <LinkBankFooter />
      </div>
    </div>
  )
}
