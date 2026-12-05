import SummaryBox from "../components/SummaryBox"
import LinkBankFooter from '../components/LinkBankFooter';
import BarTitle from "../components/BarTitle"

export default function Projects() {
  return (
    <div className="body-container">
      <a className="back-link-nav" href="/about">&lt; About the AAPB</a>
      <BarTitle title="Projects and Funding"></BarTitle>
      <div className="skinny-body-container">
      <p>The American Archive of Public Broadcasting (AAPB) is made possible through the generous support of foundations, federal agencies, and institutional partners. Their investments have enabled GBH and the Library of Congress to preserve historically significant public media, expand access to the collection, and develop new tools and resources for researchers, educators, and the public.</p>
      <h2>Our Funders and Supporters</h2>
      <p><b>Corporation for Public Broadcasting (CPB)</b></p>
      <p className="marbot"><img src="https://s3.amazonaws.com/americanarchive.org/org-logos/cpb_logo.png" alt="CPB Logo Image" /> </p>
      <p>CPB provided foundational support for the American Archive of Public Broadcasting, including its pilot, content inventory, digitization, and permanent establishment. Its support enabled GBH and the Library of Congress to become the permanent stewards of the AAPB and establish the infrastructure for a national public media archive.</p>
      <p><b>The Andrew W. Mellon Foundation</b></p>
      <p className="marbot"><img src="https://s3.amazonaws.com/americanarchive.org/org-logos/mellon_logo.png" alt="Mellon Logo Image" /> </p>
      <p>Mellon has been a major supporter of the AAPB, funding initiatives to expand the collection, strengthen archival infrastructure, improve discoverability, and develop new ways for researchers and the public to engage with historical public media.</p>
      <p><b>Institute of Museum and Library Services (IMLS)</b></p>
      <p className="marbot"><img src="https://s3.amazonaws.com/americanarchive.org/org-logos/imls_logo.png" alt="IMLS Logo Image" /> </p>
      <p>IMLS has supported projects advancing audiovisual preservation, digital stewardship, and professional training, including the Public Broadcasting Preservation Fellowship and the National Digital Stewardship Residency. Its Laura Bush 21st Century Librarian Program has helped develop the next generation of audiovisual archivists and preservation professionals.</p>
      <p><b>National Endowment for the Humanities (NEH)</b></p>
      <p className="marbot"><img src="https://s3.amazonaws.com/americanarchive.org/org-logos/neh_logo.jpg" alt="NEH Logo Image" /> </p>
      <p>NEH has supported the development and training of PBCore, the metadata standard used to describe and manage public media and audiovisual collections, helping strengthen archival practices across the field.</p>
      <p><b>Council on Library and Information Resources (CLIR)</b></p>
      <p className="marbot"><img src="https://s3.amazonaws.com/americanarchive.org/org-logos/clir_logo.png" alt="CLIR Logo Image" /> </p>
      <p>CLIR has supported the National Educational Television (NET) Collection Catalog Project and the PBS NewsHour Digitization Project, helping preserve and improve access to historically significant public television collections.</p>       
      <h2>Selected Projects and Initiatives</h2>
      <p>Over the years, these grants and partnerships have supported a range of projects that have expanded the AAPB's collection, strengthened preservation practices, and made public media more accessible.</p>
      <ul className="bullet-list">
      <li><b>The American Archive Digitization Project: </b>Established the foundation for a national archive of public broadcasting, bringing together significant historical radio and television collections from across the country.
      </li>
      <li><b>AAPB Collection Expansion and Access: </b>Mellon-supported initiatives have expanded the collection, strengthened the infrastructure for ingesting new materials, and improved access for researchers, educators, and the public.
      </li>
      <li><b>From Repository to Resource: </b>Mellon-funded initiative exploring machine learning and computational approaches to enrich metadata and improve discovery of audiovisual collections.
      </li>
      <li><b>Low-Resource Language Identification Project: </b>Mellon-funded collaboration with Brandeis University to develop tools for identifying spoken languages, including Indigenous and low-resource languages such as Samoan and Yupik, in AAPB recordings.
      </li>
      <li><b>Public Broadcasting Preservation Fellowship: </b>An IMLS-funded program supporting graduate students and public media organizations in digitizing at-risk audiovisual materials and developing long-term preservation capacity.
      </li>
      <li><b>PBS NewsHour Digitization Project: </b>A CLIR-funded collaboration among GBH, the Library of Congress, WETA, and NewsHour Productions to digitize and provide access to 32 years of predecessor programs.
      </li>
      <li><b>National Educational Television (NET) Collection Catalog Project: </b>A CLIR-funded initiative to create a national catalog of programs distributed by NET between 1952 and 1972.
      </li>
      <li><b>PBCore Development and Training Project: </b>An NEH-funded initiative to develop tools, methodologies, and training to support the use of PBCore across the public media and archival communities.
      </li>
      <li><b>Crowdsourcing and Machine Learning Project: </b>An IMLS-funded collaboration with Pop Up Archive that explored computational tools and public participation to improve audiovisual metadata.
      </li>
      <li><b>National Digital Stewardship Residency: </b>An IMLS-funded initiative to develop professional training in digital audiovisual preservation for public media collections.
      </li></ul>
      <h2>Continuing the Work</h2>
      <p>The AAPB's work extends beyond any single grant or digitization initiative. In partnership with public media organizations, archives, universities, and cultural institutions, GBH and the Library of Congress continue to preserve historically significant public broadcasting, expand the collection, improve discovery, and make this remarkable record of American history and culture accessible for future generations.</p>
      </div>
      <div className="skinnier-content">
        <LinkBankFooter />
      </div>
      </div>
  )
}