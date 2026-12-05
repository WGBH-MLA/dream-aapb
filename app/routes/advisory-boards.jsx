import { ChevronRight } from 'lucide-react'
import MemberCard from "../components/Membercard"
import BarTitle from "../components/BarTitle"
import LinkBankFooter from '../components/LinkBankFooter'

export default function CouncilAndComittee() {
  return (
    <div className="body-container">
      <a className="back-link-nav" href="/about">&lt; About the AAPB</a>
      <BarTitle title="Executive Advisory Board" />
      <div className="skinny-body-container">
        <p>The AAPB Executive Advisory Council comprises a distinguished group of individuals from across the country who are passionate about public media and its long-term preservation and accessibility. The Council helps shape and guide the strategic direction of the AAPB, with the overarching goal of ensuring that the Archive continues to serve the needs of public media stakeholders and the American people.</p>
        <p><b>The Council provides guidance to the Project Team in the following ways:</b></p>
      <ul className="bullet-list">
        <li>Advising on and making recommendations about the AAPB's strategic direction.</li>
        <li>Collaborating with the AAPB team on initiatives to raise awareness of the collection among cultural institutions and the general public.</li>
        <li>Supporting outreach to their professional networks and communities, including public media organizations and leaders, educators, government officials and agencies, foundations, journalists, historians, librarians, and technology developers.</li><li>Guides the AAPB in developing a sustainability plan and its fundraising components.</li>
        <li>Guiding the development of a long-term sustainability plan, including its fundraising components.</li>
      </ul>
      <div className="council-grid">
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/EAC_Henry_Becton.jpg" imgAlt="Henry Becton"
          name="Henry Becton"
          bio="Henry Becton served as president of WGBH Educational Foundation from 1984 until October 2007, when he was named Vice Chairman. He served as WGBH's general manager from 1978 until 1999. He is a Director of Public Radio Exchange (PRX) and the Pew Charitable Trusts. Henry is a former chairman of the Association of Public Television Stations and a former member of the boards of directors of PBS, the PBS Foundation, the Public Radio International, American Documentary Inc. (POV), and The Belo Corporation where he served as lead director. He is a Director Emeritus of Becton Dickinson and Company where he has served as its lead director, and is past trustee or director of DWS Mutual Funds (formerly Deutsche). He is a former President of the Board of Concord Academy and a former Trustee of Connecticut College, the Boston Museum of Science, the New England Aquarium and the North Bennett Street School." />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/Bitterman_photo.jpg" imgAlt="Mary G. F. Bitterman"
          name="Mary G. F. Bitterman"
          bio={
            <>
              <p>Mary G. F. Bitterman is President of The Bernard Osher Foundation, a 42-year-old philanthropic organization headquartered in San Francisco that supports higher education and the arts. The Foundation provides post-secondary scholarship funding to colleges and universities across the nation, with special attention to reentry students. It also benefits programs in integrative medicine in the United States and Sweden, including centers at the University of California, San Francisco; Harvard Medical School and Brigham and Women's Hospital in Boston; the Karolinska Institute in Stockholm, Sweden; Northwestern University; Vanderbilt University; the University of Miami; and the University of Washington. In addition, the Foundation supports a national network of lifelong learning programs for seasoned adults, the Osher Lifelong Learning Institutes, which currently operate on the campuses of 124 institutions of higher education from Maine to Alaska and Hawaii. Grants to select cultural and arts organizations are made in the San Francisco Bay Area and the State of Maine.</p>
              <p>Previously, Bitterman served as President and CEO of The James Irvine Foundation and before that as President and CEO of KQED, a major American public broadcasting center. She has served as Director of the Hawaii Public Broadcasting Authority, the Voice of America, the Hawaii State Department of Commerce and Consumer Affairs, and the East-West Center's Institute of Culture and Communication. Bitterman currently is a director of Bank of Hawaii, Bay Area Council Economic Institute, The Bernard Osher Foundation, Commonwealth Club of California, and the Hawaii Community Foundation, and she chairs the PBS Foundation Board. She also is an Advisory Council member of the Stanford Institute for Economic Policy Research, the Public Policy Institute of California, and Pacific Forum/CSIS. She is an Honorary Member of the National Presswomen's Federation and a Fellow of the National Academy of Public Administration. Bitterman received her B.A. from Santa Clara University and her M.A. and Ph.D. from Bryn Mawr College.</p>
            </>
          }
        />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/EAC_Ed_Markey.jpg" imgAlt="Ed Markey"
          name="Senator Ed Markey"
          bio="Senator Edward J. Markey (D-Mass.) is a national leader on telecommunications and technology policy and consumer protection. Having served for 20 years as Chair or Ranking Member of the Subcommittee on Telecommunications and the Internet, he was the principal author of many of the laws now governing our nation’s telephone, broadcasting, cable television, wireless and broadband communications systems. In Congress, Senator Markey has been a long-time and dedicated supporter of public media and has the photos with Big Bird and Arthur the Aardvark to prove it." />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/minow_photo.jpg" imgAlt="Mary Minow"
          name="Mary Minow - Vice Chair"
          bio="Mary Minow is a Presidential Appointee to the National Museum and Library Services Board at the Institute of Museum and Library Services (IMLS). She is a Fellow at the Berkman Klein Center for Internet and Society at Harvard University, serves as a Board Member of the Digital Public Library of America (DPLA), and consultant to the American Library Association. Mary is an attorney, library law consultant, and former librarian." />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/Sandie_Viquez_Pedlow.jpg" imgAlt="Sandie Viquez Pedlow"
          name="Sandie Viquez Pedlow"
          bio={
            <>
              <p>Sandie Viquez Pedlow, executive director of Latino Public Broadcasting (LPB), manages the operations of public media’s largest Latino-focused content developer and funder which provides programming to public television’s nearly 360 stations, multicast channels, and other media platforms. Since its inception, Latino Public Broadcasting has awarded over thirteen million dollars to filmmakers nationwide and provided over 255 hours of programming to PBS. Pedlow is the executive producer of <em>VOCES</em>, the PBS series celebrating the rich diversity of the Latino cultural experience. She was also executive producer of <em>Latino Americans</em> which was honored with a George Foster Peabody Award and an IMAGEN Award.</p>
              <p>Previously, Pedlow was Director of Programming Strategies, Associate Director of Cultural, Drama and Arts Programming, and Senior Program Officer at the Corporation for Public Broadcasting in Washington, D.C for 10 years. In this role, she led the development and funding of national public media programs which addressed history, the arts and all aspects of American culture. At CPB, she worked with the US Public Television International Consortium and the Latin American Initiative to develop and fund co-productions for public media.</p>
              <p>Sandie Pedlow also served as Director of Station Relations, PBS Education, working with stations in the marketing and promotion of PBS TeacherLine.  She began her career in public media as a writer/producer at South Carolina Educational Television (SCETV) where she developed cultural and arts programming and managed international initiatives.  Pedlow was the U.S. National Coordinator for INPUT, an international public television forum with more than 35 participating countries.  She led the first U.S. public television exchange with Gosteleradio in the former Soviet Union and U.S. producer workshops in Finland, Denmark and Norway. Pedlow served on the Vme Programming Advisory Council and has served on the boards of CINE, <em>The American Documentary</em>, <em>American Playhouse</em>, INPUT and LPB.</p>
            </>
          }
        />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/EAC_John_Ptak.jpg" imgAlt="John Ptak"
          name="John Ptak"
          bio={
            <>
              <p>John Ptak was born in San Diego, California. He began his career in the entertainment industry in 1968 when, after graduating from the University of California, Los Angeles, he joined the staff of The American Film Institute, where he was part of the team that established AFI&#39;s Center for Advanced Studies in Los Angeles. He worked thereafter as a Hollywood talent agent for 35 years, first at ICM and thereafter at William Morris and CAA, with an emphasis on directors, producers and independent films. He left CAA in 2006 to form Arsenal, which provides advisory services to film production companies and financiers.</p>
              <p>Early in his career, he was directly involved with setting up such films as Airplane, Close Encounters of the Third Kind, Coal Miner&#39;s Daughter, Jaws, National Lampoon&#39;s Vacation, and Taxi Driver. His personal clients included directors such as Bruce Beresford, Costa Gavras, Terry Gilliam, David Lynch, Wolfgang Peterson, Ridley Scott, Tony Scott and Peter Weir, as well as producers such as Miramax and National Lampoon. At CAA, he expanded the role of the talent agent by representing the financing and distribution arrangements of over 100 independent films, working with his own clients as well as with Woody Allen, Jane Campion, Kevin Costner, Paul Haggis and Anthony Minghella on such films as Crash, Dances with Wolves, Driving Miss Daisy, Fear and Loathing in Las Vegas, Hannibal, Lost Highway, The Piano, The Talented Mr. Ripley and True Romance.</p>
              <p>He was a key executive in CAA’s corporate consultancy arrangements on such accounts as Coca-Cola, IMAX, and the French bank, Credit Lyonnais, with whom he participated in the restructuring of MGM and the rebirth of United Artists in 1993. Ptak was recently an Executive Producer of Peter Weir’s The Way Back, Matt Reeves’ Let Me In, and Terry Gilliam’s Dr. Parnassus.</p>
              <p>Ptak is a member of the National Film Preservation Board of the Library of Congress, sits on the Board of Directors of The National Film Preservation Foundation, and is on the Foundation Committee of The Motion Picture &amp; Television Fund, where he played a key role in its alliance with the UCLA Health System. He also has served on advisory boards and panels for the Corporation for Public Broadcasting, The National Endowment for the Arts, UCLA, Loyola Marymount University and Chapman University.</p>
            </>
          }
        />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/EAC_Bruce_Ramer.jpg" imgAlt="Bruce Ramer"
          name="Bruce Ramer"
          bio={
            <>
              <p>Bruce M. Ramer was appointed to the CPB Board of Directors by President Barack Obama and confirmed by the Senate in August 2013. This is Mr. Ramer&#39;s second term as a member of the CPB Board, having been previously appointed for his first term by President George W. Bush. He served as chair of the CPB Board of Directors from 2010 to 2012. He is an attorney and partner at Gang, Tyre, Ramer &amp; Brown, a firm specializing in entertainment and media matters.</p>
              <p>Ramer has been active in public television since joining the board of KCET in Los Angeles in 1992. He served as chair from 2001 to 2003. He is a member of the board of trustees of the University of Southern California (USC). He is chair of the USC Institute on Entertainment Law and Business and a member of the board of councilors of the USC Annenberg School for Communication, the USC Gould School of Law, and the USC Shoah Foundation Institute for Visual History and Education. He is a member of the board of governors for the USC Center for the Digital Future, a member of the board of directors for the Foundation for the National Archives, and a member of the Peabody Board of Advisors. Ramer is founding chairman and member of the board of trustees of the Geffen Playhouse, a board member of the Southern California Committee for the Olympic Games and the Herrhausen Institute for International Dialogue, and a member of the Council on Foreign Relations and the Pacific Council on International Policy.</p>
              <p>Ramer received the American Jewish Committee Community Service Award in 1987 and the Learned Hand Award in 2005. He has also received the Beverly Hills Bar Association Entertainment Lawyer of the Year Award in 1996; the Commanders Cross of the Order of Merit of the Federal Republic of Germany in 2000; the Medal of Honor of the Konrad Adenauer Foundation in 2001 and the Survivors of the Shoah Visual History Foundation Ambassador for Humanity Award in 2002. He was named one of the 100 most powerful lawyers in California by California Business Lawyer and one of the top 100 lawyers in California by the Daily Journal.</p>
              <p>Ramer is a graduate of Princeton University and Harvard Law School. He is married to Madeline Ramer, with whom he has four children and five grandchildren.</p>
            </>
          }
        />
        <MemberCard
          name="Kathryn Washington"
        />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/siemering_photo.jpg" imgAlt="Bill Siemering"
          name="Bill Siemering"
          bio="As a founding member of the NPR Board of Directors, Bill Siemering wrote NPR&#39;s original mission and goals. He was then hired to implement it as NPR’s first director of programming and led the development of <em>All Things Considered</em>. Later, Siemering developed <em>Fresh Air</em> with Terry Gross from a local into a national program while vice president for radio at WHYY in Philadelphia. He began working overseas in 1993 as a recipient of a MacArthur Foundation Fellowship. He worked with the Open Society Foundation, (Soros) for ten years, focused on Eastern Europe, Africa and Mongolia. In 2004, he founded Developing Radio Partners (DRP) to enrich the programing of local stations in Africa on climate change and health for women and youth.  He received a Lifetime Achievement Award from National Public Radio and an honorary doctorate from State University of New York at Buffalo and from Arcadia University, Glenside, Pennsylvania. Siemering currently serves as a Senior Fellow at the Wyncote Foundation." />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/Waters_photo.jpg" imgAlt="Donald J. Waters"
          name="Donald J. Waters"
          bio="Donald J. Waters is an independent scholar and a management consultant offering strategic advice and operational analysis in the area scholarly communications. In 2019, he retired from The Andrew W. Mellon Foundation as the Senior Program Officer for Scholarly Communications after 20 years of service. Before joining the Foundation, he served as the founding Director of the Digital Library Federation (1997-1999), and as Associate University Librarian at Yale University (1993-1997). Don graduated with a Bachelor’s degree in American Studies from the University of Maryland, College Park in 1973. In 1982, he received his Ph.D. in Anthropology from Yale University. In 1995-96, he co-chaired the Task Force of the Commission on Preservation and Access and the Research Libraries Group on Archiving of Digital Information.  In 2005-2008, Don served on the Library of Congress Section 108 Study Group.  He currently serves on the Steering Committee of the Coalition for Networked Information and on the Executive Advisory Council of the American Archive of Public Broadcasting. Don is also a fellow of the American Association for the Advancement of Science. " />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/jacquie2_5858.jpg" imgAlt="Jacquie Gales Webb"
          name="Jacquie Gales Webb"
          bio={
            <>
              <p>Jacquie Gales Webb is Vice President of Radio for the Corporation for Public Broadcasting (CPB). She develops and implements funding strategies to strengthen the ability of America’s public radio stations to serve their communities with high-quality, multiplatform content. She manages grants that create content and initiatives that have touched the lives of many Americans, including <em>StoryCorps</em>, the Urban Alternative music format for millennials, and radio station outreach to communities around PBS television series. She helps to shape support for public media station collaborations and projects that help rural public radio stations increase their ability to produce content, engage with their communities, and achieve sustainability. </p>
              <p>Before joining CPB, Jacquie was a senior producer whose national awards included the Peabody award for the Smithsonian radio series “Black Radio: Telling it Like it Was” hosted by Lou Rawls and six local Emmy Awards for her work producing a live television talk and variety show at the CBS television affiliate W*USA in Washington, DC. </p>
              <p>Jacquie Gales Webb has hosted Sunday Gospel music programming on the commercial radio station 96.3 WHUR since 1990. The Magnolia Pictures documentary <em>Rejoice and Shout</em> featured her knowledge of the history of Gospel music and she was presented the Lifetime Achievement Award for continuous service and support of Gospel music by the National Convention of Gospel Choirs and Choruses.</p>
              <p>Webb has served on the advisory boards of the John F. Kennedy Center for the Performing Arts, the Smithsonian Center for Folklife and Cultural Heritage, the Foundation for the Advancement of Music Education, and the American Archives of Public Broadcasting. She graduated cum laude with a Bachelor of Arts degree in speech and communication from Emerson College in Boston in 1977. </p>
            </>
          }
        />
        <MemberCard
          imgSrc="https://s3.amazonaws.com/americanarchive.org/advisory-council/woodruff_photo.jpg" imgAlt="Judy Woodruff"
          name="Judy Woodruff - Chair"
          bio={
            <>
              <p>Broadcast journalist Judy Woodruff is the Anchor and Managing Editor of the PBS NewsHour. She has covered politics and other news for more than four decades at CNN, NBC and PBS.</p>
              <p>For 12 years, Woodruff served as anchor and senior correspondent for CNN, where her duties included anchoring the weekday program, "Inside Politics." At PBS from 1983 to 1993, she was the chief Washington correspondent for The MacNeil/Lehrer NewsHour. From 1984-1990, she also anchored PBS&#39; award-winning weekly documentary series, "Frontline with Judy Woodruff."
                In 2011, Woodruff was the principal reporter for the PBS documentary "Nancy Reagan: The Role of a Lifetime." And in 2007, she completed an extensive project on the views of young Americans called "Generation Next: Speak Up. Be Heard." Two hour-long documentaries aired on PBS, along with a series of reports on the NewsHour with Jim Lehrer, NPR and in USA Today.
                In 2006, Judy was a visiting professor at Duke University&#39;s Terry Sanford Institute of Public Policy. In 2005, she was a visiting fellow at Harvard University&#39;s Joan Shorenstein Center on the Press, Politics and Public Policy. From 2006-2013, she anchored a monthly program for Bloomberg Television, "Conversations with Judy Woodruff." </p>
              <p>At NBC News, Woodruff was White House correspondent from 1977 to 1982. For one year after that she served as NBC&#39;s Today Show Chief Washington Correspondent. She wrote the book, "This is Judy Woodruff at the White House," published in 1982 by Addison-Wesley.</p>
              <p>Woodruff is a founding co-chair of the International Women&#39;s Media Foundation, an organization dedicated to promoting and encouraging women in communication industries worldwide. She serves on the boards of trustee of the Freedom Forum, the Newseum, the Duke Endowment and the Urban Institute. She is a former member of The Knight Foundation Commission on Intercollegiate Athletics.</p>
              <p>Judy is a graduate of Duke University, where she is a trustee emerita.</p>
              <p>She is the recent recipient of the Cine Lifetime Achievement award, a Duke Distinguished Alumni award, the Edward R. Murrow Lifetime Achievement Award in Broadcast Journalism/Television, the University of Southern California Walter Cronkite Award for Excellence in Journalism, the Al Neuharth/University of South Dakota Award for Excellence in Journalism and the Gaylord Prize for Excellence in Journalism and Mass Communications from the University of Oklahoma, among others.</p>
              <p>She lives in Washington, DC, with her husband, journalist Al Hunt, and they are the parents of three children: Jeffrey, Benjamin and Lauren.</p>
            </>
          }
        />
      </div>
            </div>
          <div className="skinnier-content">
        <LinkBankFooter />
      </div>
    </div>
  )
}